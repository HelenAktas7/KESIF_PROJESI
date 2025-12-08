import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLogin from "./admin/pages/AdminLogin";
import Dashboard from "./admin/pages/Dashboard";
import AdminRoute from "./admin/routes/AdminRoute";
import PlaceCreate from "./admin/pages/PlaceCreate";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <Dashboard />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/places/new"
          element={
            <AdminRoute>
              <PlaceCreate />
            </AdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
