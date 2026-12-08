import { AppDataSource } from "../data-source.ts";
import { MoveInInspection, InspectionStatus } from "../entities/MoveInInspection.ts";
import { MoveOutRecord, MoveOutStatus, MoveOutChecklistItem } from "../entities/MoveOutRecord.ts";
import { MoveOutChecklist } from "../entities/MoveOutChecklist.ts";
import { InspectionRoom, InspectionType } from "../entities/InspectionRoom.ts";
import { InspectionPhoto } from "../entities/InspectionPhoto.ts";
import { Lease, LeaseStatus } from "../entities/Lease.ts";
import { UserRole } from "../entities/User.ts";

const leaseRepo = () => AppDataSource.getRepository(Lease);
const moveInRepo = () => AppDataSource.getRepository(MoveInInspection);
const moveOutRepo = () => AppDataSource.getRepository(MoveOutRecord);
const checklistRepo = () => AppDataSource.getRepository(MoveOutChecklist);
const roomRepo = () => AppDataSource.getRepository(InspectionRoom);
const photoRepo = () => AppDataSource.getRepository(InspectionPhoto);

// ── Shared helpers ────────────────────────────────────────────────────────────

const accessibleLease = async (leaseId: string, userId: string, role: UserRole) => {
  const lease = await leaseRepo().findOne({ where: { id: leaseId } });
  if (!lease) throw Object.assign(new Error("Lease not found"), { statusCode: 404 });
  if (role === UserRole.ADMIN) return lease;
  if (lease.tenantId !== userId && lease.landlordId !== userId)
    throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  return lease;
};

// ── Move-In ───────────────────────────────────────────────────────────────────

export const getMoveInService = async (leaseId: string, userId: string, role: UserRole) => {
  await accessibleLease(leaseId, userId, role);
  const inspection = await moveInRepo().findOne({ where: { leaseId } });
  if (!inspection) throw Object.assign(new Error("Move-in inspection not found"), { statusCode: 404 });
  return inspection;
};

export const createMoveInService = async (leaseId: string, tenantId: string) => {
  const lease = await leaseRepo().findOne({ where: { id: leaseId } });
  if (!lease) throw Object.assign(new Error("Lease not found"), { statusCode: 404 });
  if (lease.tenantId !== tenantId) throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  if (lease.status !== LeaseStatus.ACTIVE)
    throw Object.assign(new Error("Lease must be active to start move-in inspection"), { statusCode: 400 });

  const existing = await moveInRepo().findOne({ where: { leaseId } });
  if (existing) throw Object.assign(new Error("Move-in inspection already exists"), { statusCode: 409 });

  const inspection = moveInRepo().create({ leaseId, status: InspectionStatus.IN_PROGRESS } as never) as unknown as MoveInInspection;
  return moveInRepo().save(inspection);
};

export const getMoveInRoomsService = async (leaseId: string, userId: string, role: UserRole) => {
  await accessibleLease(leaseId, userId, role);
  const inspection = await moveInRepo().findOne({ where: { leaseId } });
  if (!inspection) throw Object.assign(new Error("Move-in inspection not found"), { statusCode: 404 });
  return roomRepo().find({ where: { inspectionId: inspection.id, inspectionType: InspectionType.MOVE_IN }, relations: { photos: true }, order: { createdAt: "ASC" } });
};

export const createMoveInRoomService = async (leaseId: string, tenantId: string, name: string) => {
  const lease = await leaseRepo().findOne({ where: { id: leaseId } });
  if (!lease || lease.tenantId !== tenantId) throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  const inspection = await moveInRepo().findOne({ where: { leaseId } });
  if (!inspection) throw Object.assign(new Error("Move-in inspection not found"), { statusCode: 404 });

  const room = roomRepo().create({
    inspectionId: inspection.id,
    inspectionType: InspectionType.MOVE_IN,
    name,
    isComplete: false,
  } as never) as unknown as InspectionRoom;
  return roomRepo().save(room);
};

export const updateMoveInRoomService = async (
  leaseId: string,
  roomId: string,
  tenantId: string,
  data: { notes?: string | undefined; isComplete?: boolean | undefined },
) => {
  const lease = await leaseRepo().findOne({ where: { id: leaseId } });
  if (!lease || lease.tenantId !== tenantId) throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  const room = await roomRepo().findOne({ where: { id: roomId } });
  if (!room) throw Object.assign(new Error("Room not found"), { statusCode: 404 });

  const update: Record<string, unknown> = {};
  if (data.notes !== undefined) update["notes"] = data.notes;
  if (data.isComplete !== undefined) {
    update["isComplete"] = data.isComplete;
    // If all rooms complete → mark inspection complete
    if (data.isComplete) {
      await roomRepo().update(roomId, update as never);
      const inspection = await moveInRepo().findOne({ where: { leaseId } });
      if (inspection) {
        const rooms = await roomRepo().find({
          where: { inspectionId: inspection.id, inspectionType: InspectionType.MOVE_IN },
        });
        if (rooms.every((r) => r.id === roomId || r.isComplete)) {
          await moveInRepo().update(inspection.id, {
            status: InspectionStatus.COMPLETED,
            completedAt: new Date(),
          } as never);
        }
      }
      return roomRepo().findOne({ where: { id: roomId } });
    }
  }
  await roomRepo().update(roomId, update as never);
  return roomRepo().findOne({ where: { id: roomId } });
};

export const addMoveInRoomPhotoService = async (
  leaseId: string,
  roomId: string,
  tenantId: string,
  data: { url: string; key: string },
) => {
  const lease = await leaseRepo().findOne({ where: { id: leaseId } });
  if (!lease || lease.tenantId !== tenantId) throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  const room = await roomRepo().findOne({ where: { id: roomId } });
  if (!room) throw Object.assign(new Error("Room not found"), { statusCode: 404 });

  const photo = photoRepo().create({ roomId, url: data.url, key: data.key } as never) as unknown as InspectionPhoto;
  return photoRepo().save(photo);
};

export const deleteMoveInRoomPhotoService = async (
  leaseId: string,
  roomId: string,
  photoId: string,
  tenantId: string,
) => {
  const lease = await leaseRepo().findOne({ where: { id: leaseId } });
  if (!lease || lease.tenantId !== tenantId) throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  const photo = await photoRepo().findOne({ where: { id: photoId, roomId } });
  if (!photo) throw Object.assign(new Error("Photo not found"), { statusCode: 404 });
  await photoRepo().remove(photo);
};

// ── Move-Out ──────────────────────────────────────────────────────────────────

export const getMoveOutService = async (leaseId: string, userId: string, role: UserRole) => {
  await accessibleLease(leaseId, userId, role);
  const record = await moveOutRepo().findOne({ where: { leaseId } });
  if (!record) throw Object.assign(new Error("Move-out record not found"), { statusCode: 404 });
  const checklist = await checklistRepo().find({ where: { moveOutRecordId: record.id } });
  return { ...record, checklist };
};

export const createMoveOutService = async (leaseId: string, tenantId: string) => {
  const lease = await leaseRepo().findOne({ where: { id: leaseId } });
  if (!lease) throw Object.assign(new Error("Lease not found"), { statusCode: 404 });
  if (lease.tenantId !== tenantId) throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  if (lease.status !== LeaseStatus.ACTIVE)
    throw Object.assign(new Error("Lease must be active to initiate move-out"), { statusCode: 400 });

  const existing = await moveOutRepo().findOne({ where: { leaseId } });
  if (existing) throw Object.assign(new Error("Move-out already initiated"), { statusCode: 409 });

  const record = moveOutRepo().create({ leaseId, status: MoveOutStatus.CHECKLIST_PENDING } as never) as unknown as MoveOutRecord;
  await moveOutRepo().save(record);

  // Pre-populate checklist items
  for (const item of Object.values(MoveOutChecklistItem)) {
    const entry = checklistRepo().create({ moveOutRecordId: record.id, item, isCompleted: false } as never) as unknown as MoveOutChecklist;
    await checklistRepo().save(entry);
  }

  return record;
};

export const patchChecklistItemService = async (
  leaseId: string,
  itemEnum: MoveOutChecklistItem,
  tenantId: string,
) => {
  const lease = await leaseRepo().findOne({ where: { id: leaseId } });
  if (!lease || lease.tenantId !== tenantId) throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  const record = await moveOutRepo().findOne({ where: { leaseId } });
  if (!record) throw Object.assign(new Error("Move-out record not found"), { statusCode: 404 });

  const checklistItem = await checklistRepo().findOne({
    where: { moveOutRecordId: record.id, item: itemEnum },
  });
  if (!checklistItem) throw Object.assign(new Error("Checklist item not found"), { statusCode: 404 });

  await checklistRepo().update(checklistItem.id, {
    isCompleted: true,
    completedAt: new Date(),
  } as never);

  return checklistRepo().findOne({ where: { id: checklistItem.id } });
};

export const getMoveOutRoomsService = async (leaseId: string, userId: string, role: UserRole) => {
  await accessibleLease(leaseId, userId, role);
  const record = await moveOutRepo().findOne({ where: { leaseId } });
  if (!record) throw Object.assign(new Error("Move-out record not found"), { statusCode: 404 });
  return roomRepo().find({ where: { inspectionId: record.id, inspectionType: InspectionType.MOVE_OUT }, relations: { photos: true }, order: { createdAt: "ASC" } });
};

export const updateMoveOutRoomService = async (
  leaseId: string,
  roomId: string,
  tenantId: string,
  data: { notes?: string | undefined; isComplete?: boolean | undefined },
) => {
  const lease = await leaseRepo().findOne({ where: { id: leaseId } });
  if (!lease || lease.tenantId !== tenantId) throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  const room = await roomRepo().findOne({ where: { id: roomId } });
  if (!room) throw Object.assign(new Error("Room not found"), { statusCode: 404 });

  const update: Record<string, unknown> = {};
  if (data.notes !== undefined) update["notes"] = data.notes;
  if (data.isComplete !== undefined) update["isComplete"] = data.isComplete;
  await roomRepo().update(roomId, update as never);
  return roomRepo().findOne({ where: { id: roomId } });
};

export const addMoveOutRoomPhotoService = async (
  leaseId: string,
  roomId: string,
  tenantId: string,
  data: { url: string; key: string },
) => {
  const lease = await leaseRepo().findOne({ where: { id: leaseId } });
  if (!lease || lease.tenantId !== tenantId) throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  const room = await roomRepo().findOne({ where: { id: roomId } });
  if (!room) throw Object.assign(new Error("Room not found"), { statusCode: 404 });
  const photo = photoRepo().create({ roomId, url: data.url, key: data.key } as never) as unknown as InspectionPhoto;
  return photoRepo().save(photo);
};

export const scheduleInspectionService = async (
  leaseId: string,
  tenantId: string,
  date: Date,
) => {
  const lease = await leaseRepo().findOne({ where: { id: leaseId } });
  if (!lease || lease.tenantId !== tenantId) throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  const record = await moveOutRepo().findOne({ where: { leaseId } });
  if (!record) throw Object.assign(new Error("Move-out record not found"), { statusCode: 404 });

  await moveOutRepo().update(record.id, {
    scheduledInspectionDate: date,
    status: MoveOutStatus.INSPECTION_SCHEDULED,
  } as never);
  return moveOutRepo().findOne({ where: { id: record.id } });
};

export const getRefundEstimateService = async (leaseId: string, userId: string, role: UserRole) => {
  await accessibleLease(leaseId, userId, role);
  const record = await moveOutRepo().findOne({ where: { leaseId } });
  if (!record) throw Object.assign(new Error("Move-out record not found"), { statusCode: 404 });
  return {
    refundEstimate: record.refundEstimate,
    note: "Final amount confirmed after landlord inspection",
  };
};

export const addMoveOutNoteService = async (leaseId: string, tenantId: string, note: string) => {
  const lease = await leaseRepo().findOne({ where: { id: leaseId } });
  if (!lease || lease.tenantId !== tenantId) throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  const record = await moveOutRepo().findOne({ where: { leaseId } });
  if (!record) throw Object.assign(new Error("Move-out record not found"), { statusCode: 404 });
  await moveOutRepo().update(record.id, { landlordNote: note } as never);
  return moveOutRepo().findOne({ where: { id: record.id } });
};
