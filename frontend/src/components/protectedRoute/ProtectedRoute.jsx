import { Navigate, Outlet } from "react-router-dom";

import { useSelector } from "react-redux";

export function ProtectedRoute() {
	const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

	return !isAuthenticated ? <Navigate to="/auth" /> : <Outlet />;
}
