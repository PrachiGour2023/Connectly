import { it, describe, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import userEvent from "@testing-library/user-event";
import LoginPage from "../LoginPage";

const mockLogin = vi.fn();

vi.mock("../../../../context/AuthContext", () => ({
  useAuth: () => ({
    login: mockLogin,
    setUser: vi.fn(),
  }),
}));

describe("Login Page", () => {
  beforeEach(() => {
    const queryClient = new QueryClient();

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      </QueryClientProvider>
    );
  });

  it("render login page", () => {
    expect(screen.getByText(/Welcome back/i)).toBeInTheDocument();
  });

  it("user will enter username and password correctly", async () => {
    const user = userEvent.setup();

    const usernameInput = screen.getByPlaceholderText("doejohn");
    const passwordInput = screen.getByPlaceholderText("********");

    await user.type(usernameInput, "doejohn");
    await user.type(passwordInput, "Test@123");

    expect(usernameInput).toHaveValue("doejohn");
    expect(passwordInput).toHaveValue("Test@123");

    await user.click(screen.getByRole("button", { name: /Sign in/i }));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledTimes(1);
      expect(mockLogin).toHaveBeenCalledWith({
        username: "doejohn",
        password: "Test@123",
      });
    });
  });

  it("redirects to google oauth url when user clicked the button", async () => {
    const user = userEvent.setup();
    const originalLocation = window.location;
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: { ...originalLocation, href: "" }
    })
    const googleButton = screen.getByRole("button", { name: /Google/i })
    await user.click(googleButton)
    expect(window.location.href).toBe("http://localhost:8080/api/v1/users/google")

    Object.defineProperty(window, "location", {
      configurable: true,
      value: originalLocation,
    });
  })
});