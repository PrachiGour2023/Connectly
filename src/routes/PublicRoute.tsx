import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";
import { FullPageSpinner } from "../components/ui/Spinner";

export function PublicRoute() {

    const { isAuthenticated, isInitializing } = useAuth();

    if (isInitializing) {
        <FullPageSpinner />
    }

    if (isAuthenticated) {
        return <Navigate to={'/dashboard'} replace />
    }

    return <Outlet />
}