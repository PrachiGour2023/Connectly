import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";
import { FullPageSpinner } from "../components/ui/Spinner";

export function ProtectedRoute() {

    const { isInitializing, isAuthenticated } = useAuth();

    if (isInitializing) {
        <FullPageSpinner />
    }

    if (!isAuthenticated) {
        return <Navigate to={'/login'} replace />
    }
    return <Outlet />
}