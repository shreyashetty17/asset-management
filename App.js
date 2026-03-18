import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Pages / Components
import Login from "./pages/Login";
import Dashboard from "./components/Dashboard";
import AssetList from "./pages/AssetList";
import AddAsset from "./pages/AddAsset";
import LicenseList from "./pages/LicenseList";
import AddLicense from "./pages/AddLicense";
import Users from "./pages/Users";
import Reports from "./pages/Reports";


// ✅ PROTECTED ROUTE
function PrivateRoute({ children }) {

  const token = localStorage.getItem("token");

  // If token exists → allow
  // Else → redirect to login
  return token ? children : <Navigate to="/" replace />;
}


function App() {

  return (

    <Router>

      <Routes>

        {/* ✅ PUBLIC ROUTE */}
        <Route path="/" element={<Login />} />

        {/* ✅ DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        {/* ✅ ASSETS */}
        <Route
          path="/assets"
          element={
            <PrivateRoute>
              <AssetList />
            </PrivateRoute>
          }
        />

        <Route
          path="/add-asset"
          element={
            <PrivateRoute>
              <AddAsset />
            </PrivateRoute>
          }
        />

        {/* ✅ LICENSES */}
        <Route
          path="/licenses"
          element={
            <PrivateRoute>
              <LicenseList />
            </PrivateRoute>
          }
        />

        <Route
          path="/add-license"
          element={
            <PrivateRoute>
              <AddLicense />
            </PrivateRoute>
          }
        />

        {/* ✅ USERS */}
        <Route
          path="/users"
          element={
            <PrivateRoute>
              <Users />
            </PrivateRoute>
          }
        />

        {/* ✅ REPORTS */}
        <Route
          path="/reports"
          element={
            <PrivateRoute>
              <Reports />
            </PrivateRoute>
          }
        />

        {/* ✅ DEFAULT REDIRECT */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>

    </Router>

  );

}

export default App;