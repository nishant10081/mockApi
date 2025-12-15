import { BrowserRouter, Routes, Route,Navigate } from "react-router-dom";
import Layout from "./Layout/Layout";
import Dashboard from "./Components/Dashboard/Dashboard";
import AuthPage from "./Auth/AuthPage";
import ProtectedRoute from "./Auth/protectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<AuthPage/>} />

         <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route
          element={
              <ProtectedRoute>
                <Layout/>
              </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
