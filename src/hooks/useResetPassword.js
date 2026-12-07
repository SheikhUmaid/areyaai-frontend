import { useState } from 'react';
import { authService } from '../services/auth.service';

export function useResetPassword() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);

    const resetPassword = async (id, token, newPassword) => {
        setIsLoading(true);
        setError(null);
        setSuccessMessage(null);
        try {
            const res = await authService.resetPassword(id, token, newPassword);
            setSuccessMessage(res.message || 'Password reset successfully!');
            return true;
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'An error occurred.');
            return false;
        } finally {
            setIsLoading(false);
        }
    };

    return {
        resetPassword,
        isLoading,
        error,
        setError,
        successMessage,
    };
}
