import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loading from "../pages/Loading";


function ProtectedRoute() {
    const { loading, getAccessToken } = useAuth();

    if (loading) {
        return <Loading />;
    }

    if (!getAccessToken()) {
        
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;