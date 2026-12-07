import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

/**
 * useAuth - consume the AuthContext.
 *
 * Provides:
 *   user           - the logged-in user object (null if not logged in)
 *   isLoading      - true while any auth request is in flight
 *   error          - last error message string, or null
 *   login(creds)           -> POST /api/users/login
 *   register(userData)     -> POST /api/users/register
 *   updateProfile(data)    -> PUT  /api/users/profile
 *   deleteProfile()        -> DELETE /api/users/profile
 *   logout()               -> POST /api/users/logout
 */
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
