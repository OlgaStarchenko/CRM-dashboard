import { Navigate, Outlet } from "react-router-dom";

import { useSelector } from "react-redux";

export function PublicRoute() {
	const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

	return isAuthenticated ? <Navigate to="/" /> : <Outlet />;
}
