import { createContext, useContext } from "react";
import type { AuthContextType } from "./type";

export const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be inside Auth Provider")
    }
    return context;
}