import AuthProvider from "./context/AuthProvider";
import ErrorBoundary from "./layouts/ErrorBoundary";
import { RootLayout } from "./routes/route";

export default function App() {

  return (
    <ErrorBoundary>
      <AuthProvider>
        <RootLayout />
      </AuthProvider>
    </ErrorBoundary>
  );
}