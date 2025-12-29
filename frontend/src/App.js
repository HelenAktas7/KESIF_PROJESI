import { BrowserRouter, Routes, Route } from "react-router-dom";
import "leaflet/dist/leaflet.css";

import Home from "./pages/Home";
import PlaceDetail from "./PlaceDetail";
import Explore from "./pages/Explore";
import RoutesPage from "./pages/Routes";
import RouteDetail from "./pages/RouteDetail";
import About from "./pages/About";


import PublicLayout from "./components/PublicLayout";
import ScrollToTop from "./components/ScrollToTop";

// admin
import AdminLogin from "./admin/pages/AdminLogin";
import Dashboard from "./admin/pages/Dashboard";
import AdminRoute from "./admin/routes/AdminRoute";
import AdminLayout from "./admin/components/AdminLayout";
import PlaceCreate from "./admin/pages/PlaceCreate";
import PlacesList from "./admin/pages/PlacesList";
import PlaceEdit from "./admin/pages/PlaceEdit";
import Categories from "./admin/pages/Categories";
import CategoryEdit from "./admin/pages/CategoryEdit";
import Cities from "./admin/pages/Cities";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/places/:id" element={<PlaceDetail />} />
          <Route path="/routes" element={<RoutesPage />} />
          <Route path="/routes/:id" element={<RouteDetail />} />
          <Route path="/about" element={<About />} />

        </Route>

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="places" element={<PlacesList />} />
          <Route path="places/new" element={<PlaceCreate />} />
          <Route path="places/:id/edit" element={<PlaceEdit />} />
          <Route path="categories" element={<Categories />} />
          <Route path="categories/:id/edit" element={<CategoryEdit />} />
          <Route path="cities" element={<Cities />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
