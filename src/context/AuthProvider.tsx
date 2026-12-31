import { AuthContext } from "./AuthContext";
import { authServices } from "../features/auth/authService";
import { useState, useEffect, useCallback } from "react";
import { refreshAccessToken, setAccessToken } from "../services/apiClient";
import { useQueryClient } from "@tanstack/react-query";
import type { AuthContextType, LoginCreds, SignupCreds, User } from "./type";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {

    const queryClient = useQueryClient();
    const [user, setUser] = useState<User | null>(null);
    const [isInitializing, setIsInitializing] = useState<boolean>(true)

    useEffect(() => {
        let cancelled = false;
        async function initializeAuth() {
            try {
                const token = await refreshAccessToken();
                const userDetails = await authServices.getCurrentUser();
                if (cancelled) return;
                setAccessToken(typeof token === "string" ? token : null)
                setUser(userDetails?.data);
            } catch (error) {
                if (!cancelled) setUser(null)
            } finally {
                setIsInitializing(false)
            }
        }

        initializeAuth();
        return () => {
            cancelled = true
        }
    }, [])

    const login = useCallback(async (credentials: LoginCreds) => {
        const response = await authServices.login(credentials);
        const { accessToken, user } = response.data;
        if (accessToken) {
            setAccessToken(accessToken)
        }
        return user
    }, [])

    const signup = useCallback(async (credentials: SignupCreds) => {
        await authServices.signup(credentials);
    }, [])

    const logout = async () => {
        try {
            await authServices.logout();
        } finally {
            setAccessToken(null)
            setUser(null)
            queryClient.clear();
        }
    }

    const value: AuthContextType = {
        user,
        login,
        signup,
        logout,
        isInitializing,
        isAuthenticated: !!user,
        setUser
    }
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider