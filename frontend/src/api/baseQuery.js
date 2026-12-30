import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logout } from "../redux/authSlice";

const rawBaseQuery = fetchBaseQuery({
	baseUrl: "/api",
	prepareHeaders: (headers, { getState }) => {
		const token = getState().auth.token;

		if (token) {
			headers.set("Authorization", `Bearer ${token}`);
		}

		return headers;
	},
});

export async function baseQuery(args, api, extraOptions) {
	const result = await rawBaseQuery(args, api, extraOptions);

	if (result.error?.status === 401 && api.getState().auth.token) {
		localStorage.removeItem("token");
		localStorage.removeItem("user");

		api.dispatch(logout());

		api.dispatch({ type: "leadsApi/resetApiState" });
		api.dispatch({ type: "clientsApi/resetApiState" });
		api.dispatch({ type: "authApi/resetApiState" });
	}

	return result;
}
