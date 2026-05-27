import AppRouter from "./router";
import { AuthProvider } from "./store/authStore";
import LenisProvider from "./components/layout/LenisProvider";

export default function App() {
  return (
    <AuthProvider>
      <LenisProvider>
        <AppRouter />
      </LenisProvider>
    </AuthProvider>
  );
}