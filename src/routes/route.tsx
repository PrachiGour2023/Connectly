import { createBrowserRouter } from "react-router";
import { PublicRoute } from "./PublicRoute";
import { ProtectedRoute } from "./ProtectedRoute";
import { RouterProvider } from "react-router/dom";
import LoginPage from "../features/auth/components/LoginPage";
import SignupPage from "../features/auth/components/SignupPage";
import { Navigate } from "react-router";
import ForgotPassword from "../features/auth/components/ForgotPassword";
import ResetPassword from "../features/auth/components/ResetPassword";
import Dashboard from "../features/post/component/Dashboard";

const user = {
    id: 1,
    isAdmin: true,
    name: 'Prachi'
}

export const routes = createBrowserRouter([
    {
        element: <PublicRoute />,
        children: [
            { path: '/', element: <Navigate to='/login' replace /> },
            { path: '/login', element: <LoginPage /> },
            { path: '/create-account', element: <SignupPage /> },
            { path: '/forgot-password', element: <ForgotPassword /> },
            { path: '/reset-password/:resetToken', element: <ResetPassword /> }
        ]
    },
    {
        element: <ProtectedRoute />,
        children: [
            { path: '/dashboard', element: <Dashboard user={user} /> },
        ]
    }
])

export const RootLayout = () => <RouterProvider router={routes} />