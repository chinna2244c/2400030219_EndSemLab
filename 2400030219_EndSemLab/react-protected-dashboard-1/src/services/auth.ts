export const login = (username: string, password: string): boolean => {
    // Simulate a login process
    if (username === 'user' && password === 'password') {
        localStorage.setItem('authenticated', 'true');
        return true;
    }
    return false;
};

export const logout = (): void => {
    localStorage.removeItem('authenticated');
};

export const isAuthenticated = (): boolean => {
    return localStorage.getItem('authenticated') === 'true';
};