import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";


const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1";
let accessToken: string | null = null;

export const apiInstance = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json'
    }
})

export const setAccessToken = (token: string | null) => {
    accessToken = token
}

export const getAccessToken = () => {
    return accessToken;
}

const onServerError = (error: unknown) => {
    if (axios.isAxiosError(error)) {
        if (error.response) {
            const message = error?.response?.data?.message || `Request failed with status ${error?.response?.status}`
            throw new Error(message)
        }

        if (error.request) {
            throw new Error('Network error. Please check your internet connection.');
        }
    }
    throw new Error(
        error instanceof Error ? error.message : 'An unexpected error occurred.'
    );
}

let refreshPromise: ReturnType<typeof apiInstance.post> | null = null;

export const refreshAccessToken = () => {
    if (!refreshPromise) {
        refreshPromise = apiInstance
            .post('/users/refresh-token')
            .then(res => {
                const token = res.data.data.accessToken;
                if (!token) throw new Error("Invalid token")
                setAccessToken(token)
                return token;
            })
            .finally(() => {
                refreshPromise = null
            })
    }
    return refreshPromise;
}

apiInstance.interceptors.request.use((config) => {
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`
    }
    return config;
})

apiInstance.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        onServerError(error)
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
        const status = error.response ? error.response.status : null;

        if (status === 401 && !originalRequest._retry && !originalRequest.url?.includes('/refresh-token')) {

            originalRequest._retry = true
            try {
                await refreshAccessToken();
                return apiInstance(originalRequest)
            } catch (refreshError) {
                setAccessToken(null)
                return Promise.reject(refreshError)
            }
        }
    }
)