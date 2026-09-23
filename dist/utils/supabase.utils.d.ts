export declare const uploadFile: (buffer: Buffer, key: string, mimeType: string) => Promise<{
    url: string;
    key: string;
    bucket: string;
}>;
export declare const deleteFile: (key: string) => Promise<void>;
//# sourceMappingURL=supabase.utils.d.ts.map