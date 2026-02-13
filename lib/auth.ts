const AUTH_TOKEN_KEY = "it-profile-auth-token";
const TOKEN_EXPIRY_KEY = "it-profile-auth-expiry";
const TOKEN_DURATION = 30 * 60 * 1000; // 30 minutes

export function setAuthToken(): void {
    if (typeof window === "undefined") return;
    const token = crypto.randomUUID();
    const expiry = Date.now() + TOKEN_DURATION;
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    localStorage.setItem(TOKEN_EXPIRY_KEY, expiry.toString());
}

export function isAuthenticated(): boolean {
    if (typeof window === "undefined") return false;

    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    const expiry = localStorage.getItem(TOKEN_EXPIRY_KEY);

    if (!token || !expiry) return false;

    if (Date.now() > parseInt(expiry, 10)) {
        clearAuthToken();
        return false;
    }

    return true;
}

export function clearAuthToken(): void {
    if (typeof window === "undefined") return;
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(TOKEN_EXPIRY_KEY);
}
