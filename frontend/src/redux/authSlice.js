import { createSlice } from "@reduxjs/toolkit";

const savedToken = localStorage.getItem("token");
const savedUser = localStorage.getItem("user");

const initialState = {
	user: savedUser ? JSON.parse(savedUser) : null,
	token: savedToken,
	isAuthenticated: Boolean(savedToken && savedUser),
};

const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {
		setUser: (state, action) => {
			state.user = {
				id: action.payload.id,
				email: action.payload.email,
				name: action.payload.name,
			};
			state.token = action.payload.token;
			state.isAuthenticated = true;
		},
		logout: (state) => {
			state.user = null;
			state.token = null;
			state.isAuthenticated = false;
		},
	},
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
