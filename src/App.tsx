// src/App.tsx

import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import AnimatedCursor from "./components/AnimatedCursor";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AnimatedCursor />
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
