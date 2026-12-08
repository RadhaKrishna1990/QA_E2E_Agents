/** Test users from the user story. The password comes from .env (SAUCE_PASSWORD). */
export const PASSWORD = process.env.SAUCE_PASSWORD ?? 'secret_sauce';

export const USERS = {
    standard: 'standard_user',
    lockedOut: 'locked_out_user',
    problem: 'problem_user',
    performanceGlitch: 'performance_glitch_user',
} as const;

export type UserKey = keyof typeof USERS;
