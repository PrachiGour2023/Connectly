import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import { expect, describe, it } from "vitest";
import ForgotPassword from "../ForgotPassword";
import { MemoryRouter } from "react-router";
import userEvent from "@testing-library/user-event";

const mockForgotPassword = vi.fn();

vi.mock("../../authService", () => ({
    authServices: {
        forgotPassword: (args: unknown) => mockForgotPassword(args)
    }
}))

describe('Forgot Password', () => {
    beforeEach(() => {
        const queryClient = new QueryClient();
        render(
            <QueryClientProvider client={queryClient}>
                <MemoryRouter>
                    <ForgotPassword />
                </MemoryRouter>
            </QueryClientProvider>
        )
    })

    it('render forgot password screen', () => {
        expect(screen.getByText(/Reset your password/i)).toBeInTheDocument();
    })

    it('verify user email to reset the password when clicked', async () => {
        const event = userEvent.setup();
        mockForgotPassword.mockResolvedValueOnce({ data: { success: true } });

        const emailInput = screen.getByPlaceholderText('you@company.com')
        await event.type(emailInput, "user@gmail.com")
        expect(emailInput).toHaveValue("user@gmail.com")

        await event.click(screen.getByRole('button', { name: /Send reset link/i }))

        await waitFor(() => {
            expect(mockForgotPassword).toHaveBeenCalledTimes(1);
            expect(mockForgotPassword).toHaveBeenCalledWith("user@gmail.com")
        })
        expect(await screen.findByText(/Email verified successfully, link sent.../i)).toBeInTheDocument();
    })
})