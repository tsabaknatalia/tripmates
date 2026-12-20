import bcrypt from "bcryptjs";

const HASH_ROUNDS = 12;
const TIMING_EQUALIZER_HASH = "$2b$12$66tWLPpAZ3ITTE45nG0K/uS2uCik3EtXkCH1MH3Izu/Y.ABPcKOt6";

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, HASH_ROUNDS);
}

export async function verifyPassword(password: string, hash: string | null): Promise<boolean> {
  const isMatch = await bcrypt.compare(password, hash ?? TIMING_EQUALIZER_HASH);
  return hash !== null && isMatch;
}
