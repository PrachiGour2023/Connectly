export interface User {
    accessToken: string;
    refreshToken: string;
    user: {
        _id: string;
        avatar: {
            _id: string;
            url: string;
        },
        createdAt: string;
        email: string;
        isEmailVerified: boolean;
        loginType: string;
        role: string;
        updatedAt: string;
        username: string;
    }
}

export interface LoginCreds {
    username: string;
    password: string;
}

export interface SignupCreds {
    username: string;
    email: string;
    password: string;
}

export interface AuthContextType {
    user: User,
    login: (credentials: LoginCreds) => Promise<User>
    signup: (credentials: SignupCreds) => Promise<void>
    logout: () => Promise<void>
    isInitializing: boolean;
    isAuthenticated: boolean;
    setUser: (user: User) => void;
}