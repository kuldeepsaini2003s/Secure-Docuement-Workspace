import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage.js";
import DocumentsPage from "./pages/DocumentsPage.js";
import TrashPage from "./pages/TrashPage.js";
import AdminPage from "./pages/AdminPage.js";
import SharePage from "./pages/SharePage.js";
import AppLayout from "./components/AppLayout.js";
import RoleRoute from "./features/auth/RoleRoute.js";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/share/:token" element={<SharePage />} />
        <Route element={<AppLayout />}>
          <Route path="/" element={<DocumentsPage />} />
          <Route
            path="/trash"
            element={
              <RoleRoute allow={["admin", "editor"]}>
                <TrashPage />
              </RoleRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <RoleRoute allow={["admin"]}>
                <AdminPage />
              </RoleRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
