// Social login (Google / Facebook): the backend handles the whole OAuth round-trip,
// sets the login cookie and sends the browser back to /explore (or /login?error=<code>).
const BACKEND_URL = (import.meta.env.VITE_BASE_URL || (import.meta.env.PROD ? 'https://areyaai-backend.onrender.com' : 'http://localhost:5000')).replace(/\/+$/, '');

/** @param {'google'|'facebook'} provider */
export const startSocialLogin = (provider) => {
    window.location.href = `${BACKEND_URL}/${provider}`;
};

const PROVIDER_NAMES = { google: 'Google', facebook: 'Facebook' };

/** Turns the backend's `?error=<code>` into a message for the login page (null if none). */
export const socialLoginErrorMessage = (code) => {
    if (!code) return null;
    if (code === "account_exists") return "This email already has an Areyaai account. Use your original sign-in method. No accounts were merged.";
    if (code === "session_expired") return "Your sign-in session expired. Please start again and allow cookies.";
    if (code === "invalid_profile") return "We could not read your profile. Try again or use email sign-in.";
    const [provider, reason] = code.split('_');
    const name = PROVIDER_NAMES[provider];

    if (code === 'no_email') {
        return "We couldn't get an email address from your account. Please allow email access, or register with email.";
    }
    if (code === 'email_unverified') {
        return 'Please verify your email with your provider or use your original sign-in method.';
    }
    if (name && reason === 'unavailable') return `${name} sign-in isn't available right now. Please use email and password.`;
    if (name && reason === 'cancelled') return `${name} sign-in was cancelled.`;
    if (name) return `${name} sign-in failed. Please try again.`;
    return 'Sign-in failed. Please try again.';
};
