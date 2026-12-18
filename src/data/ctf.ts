export const CTF_CATEGORIES = ['web', 'crypto', 'pwn', 'reverse', 'forensics', 'misc'] as const;
export type CtfCategory = (typeof CTF_CATEGORIES)[number];

export const CTF_DIFFICULTIES = ['easy', 'medium', 'hard'] as const;
export type CtfDifficulty = (typeof CTF_DIFFICULTIES)[number];

export const CTF_EVENT_STATUSES = ['upcoming', 'ongoing', 'ended'] as const;
export type CtfEventStatus = (typeof CTF_EVENT_STATUSES)[number];
