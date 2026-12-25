import type { LoginCreds, SignupCreds } from "../../context/type";
import { apiInstance } from "../../services/apiClient"

export const authServices = {
    getCurrentUser: async () => {
        const response = await apiInstance.get('/users/current-user');
        return response?.data;
    },
    login: async (creds: LoginCreds) => {
        const response = await apiInstance.post('/users/login', creds);
        return response?.data;
    },
    signup: async (creds: SignupCreds) => {
        const response = await apiInstance.post('/users/register', creds);
        return response?.data
    },
    logout: async () => {
        const response = await apiInstance.post('/users/logout');
        return response;
    },
    forgotPassword: async (email: string) => {
        const response = await apiInstance.post('/users/forgot-password', { email });
        return response;
    },
    resetPassword: async (resetToken: string, password: string) => {
        const response = await apiInstance.post(`/users/reset-password/${resetToken}`, {
            newPassword: password
        });
        return response;
    }
}