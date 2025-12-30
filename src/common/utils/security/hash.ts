import bycrpt from 'bcrypt';

export const createHash = async (data: string): Promise<string> => {
    return await bycrpt.hash(data, 10);
}

export const compareHash = async (data: string, hash: string): Promise<boolean> => {
    return await bycrpt.compare(data, hash);
}