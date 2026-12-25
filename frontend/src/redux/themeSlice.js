import { createSlice } from "@reduxjs/toolkit";

const savedTheme = localStorage.getItem("isDark");

const initialState = {
	isDark: savedTheme === "true",
};

const themeSlice = createSlice({
	name: "theme",
	initialState,
	reducers: {
		toggleTheme: (state) => {
			state.isDark = !state.isDark;
			localStorage.setItem("isDark", state.isDark);
		},
	},
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
