import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach, vi } from "vitest";
import SignupPage from "../SignupPage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router";
import '../../../../context/AuthContext'
import userEvent from "@testing-library/user-event";

const mockSignup = vi.fn();

vi.mock('../../../../context/AuthContext', () => ({
    useAuth: () => ({
        signup: mockSignup,
        setUser: vi.fn()
    })
}))

describe('Sign Up Page', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        const queryClient = new QueryClient();
        render(
            <QueryClientProvider client={queryClient}>
                <MemoryRouter>
                    <SignupPage />
                </MemoryRouter>
            </QueryClientProvider>
        )
    })

    it('render signup page', () => {
        expect(screen.getByText(/Create your account/i)).toBeInTheDocument();
    })

    it('user will enter username, email and password and submit', async () => {
        const event = userEvent.setup();

        const usernameInput = screen.getByPlaceholderText('doejohn');
        const emailInput = screen.getByPlaceholderText('name@company.com');
        const passwordInput = screen.getByPlaceholderText('********');

        await event.type(usernameInput, 'doejohn');
        await event.type(emailInput, 'user@gmail.com');
        await event.type(passwordInput, 'Test@123');

        expect(usernameInput).toHaveValue('doejohn')
        expect(emailInput).toHaveValue('user@gmail.com')
        expect(passwordInput).toHaveValue('Test@123')

        await event.click(screen.getByRole('button', { name: /Create account/i }))

        expect(
            await screen.findByText(/Account created! Redirecting to login/i)
        ).toBeInTheDocument();
    })

    it('user will redirect to OAuth screen when user clicked on google', async () => {
        const event = userEvent.setup();
        const originalLocation = window.location;
        Object.defineProperty(window, 'location', {
            configurable: true,
            value: { ...originalLocation, href: "" }
        })

        const googleButton = screen.getByRole('button', { name: /Google/i })
        await event.click(googleButton)

        expect(window.location.href).toBe("http://localhost:8080/api/v1/users/google")

        Object.defineProperty(window, "location", {
            configurable: true,
            value: originalLocation,
        });
    })
})