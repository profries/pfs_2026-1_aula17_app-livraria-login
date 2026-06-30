import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth";

export default function PrivateRoute() {
    const { usuario } = useAuth();
    if(!usuario) {
        return <Navigate to="/login" />        
    }
    return <Outlet />
}