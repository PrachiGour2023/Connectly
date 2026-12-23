import AuthProvider from "./context/AuthProvider";
import SignupPage from "./features/auth/components/SignupPage";
import { RootLayout } from "./routes/route";

export default function App() {

  return (
    <AuthProvider>
      <RootLayout />
    </AuthProvider>
  );
}