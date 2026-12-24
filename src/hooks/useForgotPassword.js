import { useState } from 'react';
import { authService } from '../services/auth.service';

export function useForgotPassword() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [isSent, setIsSent] = useState(false);

    const generateResetLink = async (email) => {
        setIsLoading(true);
        setError(null);
        try {
            await authService.generateResetLink(email);
            setIsSent(true);
            return true;
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'An error occurred.');
            return false;
        } finally {
            setIsLoading(false);
        }
    };

    return {
        generateResetLink,
        isLoading,
        error,
        isSent,
        editAddress: () => { setIsSent(false); setError(null); },
    };
}
