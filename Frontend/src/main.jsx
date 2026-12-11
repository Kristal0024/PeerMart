import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { WishlistProvider } from "./context/WishlistContext";
import { AuthProvider } from "./context/AuthContext";
import { NotificationProvider } from "./context/NotificationContext";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
        <NotificationProvider>
      <WishlistProvider>
          <App />
      </WishlistProvider>
        </NotificationProvider>
    </AuthProvider>
  </BrowserRouter>,
);
