import { useMemo } from 'react';

export type PasswordStrength = 'Weak Password' | 'Level 1' | 'Level 2' | 'Level 3';

export const checkPasswordStrength = (password: string): PasswordStrength => {
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score === 0) return 'Weak Password';
    if (score === 1) return 'Level 1';
    if (score === 2 || score === 3) return 'Level 2';
    return 'Level 3';
};

/**
 * ✅ Custom Hook
 */
export const usePasswordStrength = (password: string): PasswordStrength => {
    const strength = useMemo(() => {
        return checkPasswordStrength(password);
    }, [password]);

    return strength;
};
