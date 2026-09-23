import { AppDataSource } from "../data-source.js";
import { MoveInInspection, InspectionStatus } from "../entities/MoveInInspection.js";
import { MoveOutRecord, MoveOutStatus, MoveOutChecklistItem } from "../entities/MoveOutRecord.js";
import { MoveOutChecklist } from "../entities/MoveOutChecklist.js";
import { InspectionRoom, InspectionType } from "../entities/InspectionRoom.js";
import { InspectionPhoto } from "../entities/InspectionPhoto.js";
import { Lease, LeaseStatus } from "../entities/Lease.js";
import { UserRole } from "../entities/User.js";
const leaseRepo = () => AppDataSource.getRepository(Lease);
const moveInRepo = () => AppDataSource.getRepository(MoveInInspection);
const moveOutRepo = () => AppDataSource.getRepository(MoveOutRecord);
const checklistRepo = () => AppDataSource.getRepository(MoveOutChecklist);
const roomRepo = () => AppDataSource.getRepository(InspectionRoom);
const photoRepo = () => AppDataSource.getRepository(InspectionPhoto);
// ── Shared helpers ────────────────────────────────────────────────────────────
const accessibleLease = async (leaseId, userId, role) => {
    const lease = await leaseRepo().findOne({ where: { id: leaseId } });
    if (!lease)
        throw Object.assign(new Error("Lease not found"), { statusCode: 404 });
    if (role === UserRole.ADMIN)
        return lease;
    if (lease.tenantId !== userId && lease.landlordId !== userId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    return lease;
};
// ── Move-In ───────────────────────────────────────────────────────────────────
export const getMoveInService = async (leaseId, userId, role) => {
    await accessibleLease(leaseId, userId, role);
    const inspection = await moveInRepo().findOne({ where: { leaseId } });
    if (!inspection)
        throw Object.assign(new Error("Move-in inspection not found"), { statusCode: 404 });
    return inspection;
};
export const createMoveInService = async (leaseId, tenantId) => {
    const lease = await leaseRepo().findOne({ where: { id: leaseId } });
    if (!lease)
        throw Object.assign(new Error("Lease not found"), { statusCode: 404 });
    if (lease.tenantId !== tenantId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    if (lease.status !== LeaseStatus.ACTIVE)
        throw Object.assign(new Error("Lease must be active to start move-in inspection"), { statusCode: 400 });
    const existing = await moveInRepo().findOne({ where: { leaseId } });
    if (existing)
        throw Object.assign(new Error("Move-in inspection already exists"), { statusCode: 409 });
    const inspection = moveInRepo().create({ leaseId, status: InspectionStatus.IN_PROGRESS });
    return moveInRepo().save(inspection);
};
export const getMoveInRoomsService = async (leaseId, userId, role) => {
    await accessibleLease(leaseId, userId, role);
    const inspection = await moveInRepo().findOne({ where: { leaseId } });
    if (!inspection)
        throw Object.assign(new Error("Move-in inspection not found"), { statusCode: 404 });
    return roomRepo().find({ where: { inspectionId: inspection.id, inspectionType: InspectionType.MOVE_IN } });
};
export const createMoveInRoomService = async (leaseId, tenantId, name) => {
    const lease = await leaseRepo().findOne({ where: { id: leaseId } });
    if (!lease || lease.tenantId !== tenantId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    const inspection = await moveInRepo().findOne({ where: { leaseId } });
    if (!inspection)
        throw Object.assign(new Error("Move-in inspection not found"), { statusCode: 404 });
    const room = roomRepo().create({
        inspectionId: inspection.id,
        inspectionType: InspectionType.MOVE_IN,
        name,
        isComplete: false,
    });
    return roomRepo().save(room);
};
export const updateMoveInRoomService = async (leaseId, roomId, tenantId, data) => {
    const lease = await leaseRepo().findOne({ where: { id: leaseId } });
    if (!lease || lease.tenantId !== tenantId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    const room = await roomRepo().findOne({ where: { id: roomId } });
    if (!room)
        throw Object.assign(new Error("Room not found"), { statusCode: 404 });
    const update = {};
    if (data.notes !== undefined)
        update["notes"] = data.notes;
    if (data.isComplete !== undefined) {
        update["isComplete"] = data.isComplete;
        // If all rooms complete → mark inspection complete
        if (data.isComplete) {
            await roomRepo().update(roomId, update);
            const inspection = await moveInRepo().findOne({ where: { leaseId } });
            if (inspection) {
                const rooms = await roomRepo().find({
                    where: { inspectionId: inspection.id, inspectionType: InspectionType.MOVE_IN },
                });
                if (rooms.every((r) => r.id === roomId || r.isComplete)) {
                    await moveInRepo().update(inspection.id, {
                        status: InspectionStatus.COMPLETED,
                        completedAt: new Date(),
                    });
                }
            }
            return roomRepo().findOne({ where: { id: roomId } });
        }
    }
    await roomRepo().update(roomId, update);
    return roomRepo().findOne({ where: { id: roomId } });
};
export const addMoveInRoomPhotoService = async (leaseId, roomId, tenantId, data) => {
    const lease = await leaseRepo().findOne({ where: { id: leaseId } });
    if (!lease || lease.tenantId !== tenantId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    const room = await roomRepo().findOne({ where: { id: roomId } });
    if (!room)
        throw Object.assign(new Error("Room not found"), { statusCode: 404 });
    const photo = photoRepo().create({ roomId, url: data.url, key: data.key });
    return photoRepo().save(photo);
};
export const deleteMoveInRoomPhotoService = async (leaseId, roomId, photoId, tenantId) => {
    const lease = await leaseRepo().findOne({ where: { id: leaseId } });
    if (!lease || lease.tenantId !== tenantId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    const photo = await photoRepo().findOne({ where: { id: photoId, roomId } });
    if (!photo)
        throw Object.assign(new Error("Photo not found"), { statusCode: 404 });
    await photoRepo().remove(photo);
};
// ── Move-Out ──────────────────────────────────────────────────────────────────
export const getMoveOutService = async (leaseId, userId, role) => {
    await accessibleLease(leaseId, userId, role);
    const record = await moveOutRepo().findOne({ where: { leaseId } });
    if (!record)
        throw Object.assign(new Error("Move-out record not found"), { statusCode: 404 });
    const checklist = await checklistRepo().find({ where: { moveOutRecordId: record.id } });
    return { ...record, checklist };
};
export const createMoveOutService = async (leaseId, tenantId) => {
    const lease = await leaseRepo().findOne({ where: { id: leaseId } });
    if (!lease)
        throw Object.assign(new Error("Lease not found"), { statusCode: 404 });
    if (lease.tenantId !== tenantId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    if (lease.status !== LeaseStatus.ACTIVE)
        throw Object.assign(new Error("Lease must be active to initiate move-out"), { statusCode: 400 });
    const existing = await moveOutRepo().findOne({ where: { leaseId } });
    if (existing)
        throw Object.assign(new Error("Move-out already initiated"), { statusCode: 409 });
    const record = moveOutRepo().create({ leaseId, status: MoveOutStatus.CHECKLIST_PENDING });
    await moveOutRepo().save(record);
    // Pre-populate checklist items
    for (const item of Object.values(MoveOutChecklistItem)) {
        const entry = checklistRepo().create({ moveOutRecordId: record.id, item, isCompleted: false });
        await checklistRepo().save(entry);
    }
    return record;
};
export const patchChecklistItemService = async (leaseId, itemEnum, tenantId) => {
    const lease = await leaseRepo().findOne({ where: { id: leaseId } });
    if (!lease || lease.tenantId !== tenantId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    const record = await moveOutRepo().findOne({ where: { leaseId } });
    if (!record)
        throw Object.assign(new Error("Move-out record not found"), { statusCode: 404 });
    const checklistItem = await checklistRepo().findOne({
        where: { moveOutRecordId: record.id, item: itemEnum },
    });
    if (!checklistItem)
        throw Object.assign(new Error("Checklist item not found"), { statusCode: 404 });
    await checklistRepo().update(checklistItem.id, {
        isCompleted: true,
        completedAt: new Date(),
    });
    return checklistRepo().findOne({ where: { id: checklistItem.id } });
};
export const getMoveOutRoomsService = async (leaseId, userId, role) => {
    await accessibleLease(leaseId, userId, role);
    const record = await moveOutRepo().findOne({ where: { leaseId } });
    if (!record)
        throw Object.assign(new Error("Move-out record not found"), { statusCode: 404 });
    return roomRepo().find({ where: { inspectionId: record.id, inspectionType: InspectionType.MOVE_OUT } });
};
export const updateMoveOutRoomService = async (leaseId, roomId, tenantId, data) => {
    const lease = await leaseRepo().findOne({ where: { id: leaseId } });
    if (!lease || lease.tenantId !== tenantId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    const room = await roomRepo().findOne({ where: { id: roomId } });
    if (!room)
        throw Object.assign(new Error("Room not found"), { statusCode: 404 });
    const update = {};
    if (data.notes !== undefined)
        update["notes"] = data.notes;
    if (data.isComplete !== undefined)
        update["isComplete"] = data.isComplete;
    await roomRepo().update(roomId, update);
    return roomRepo().findOne({ where: { id: roomId } });
};
export const addMoveOutRoomPhotoService = async (leaseId, roomId, tenantId, data) => {
    const lease = await leaseRepo().findOne({ where: { id: leaseId } });
    if (!lease || lease.tenantId !== tenantId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    const room = await roomRepo().findOne({ where: { id: roomId } });
    if (!room)
        throw Object.assign(new Error("Room not found"), { statusCode: 404 });
    const photo = photoRepo().create({ roomId, url: data.url, key: data.key });
    return photoRepo().save(photo);
};
export const scheduleInspectionService = async (leaseId, tenantId, date) => {
    const lease = await leaseRepo().findOne({ where: { id: leaseId } });
    if (!lease || lease.tenantId !== tenantId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    const record = await moveOutRepo().findOne({ where: { leaseId } });
    if (!record)
        throw Object.assign(new Error("Move-out record not found"), { statusCode: 404 });
    await moveOutRepo().update(record.id, {
        scheduledInspectionDate: date,
        status: MoveOutStatus.INSPECTION_SCHEDULED,
    });
    return moveOutRepo().findOne({ where: { id: record.id } });
};
export const getRefundEstimateService = async (leaseId, userId, role) => {
    await accessibleLease(leaseId, userId, role);
    const record = await moveOutRepo().findOne({ where: { leaseId } });
    if (!record)
        throw Object.assign(new Error("Move-out record not found"), { statusCode: 404 });
    return {
        refundEstimate: record.refundEstimate,
        note: "Final amount confirmed after landlord inspection",
    };
};
export const addMoveOutNoteService = async (leaseId, tenantId, note) => {
    const lease = await leaseRepo().findOne({ where: { id: leaseId } });
    if (!lease || lease.tenantId !== tenantId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    const record = await moveOutRepo().findOne({ where: { leaseId } });
    if (!record)
        throw Object.assign(new Error("Move-out record not found"), { statusCode: 404 });
    await moveOutRepo().update(record.id, { landlordNote: note });
    return moveOutRepo().findOne({ where: { id: record.id } });
};
//# sourceMappingURL=inspection.service.js.map