import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import themeReducer from "./themeSlice";

import { baseApiLeads } from "../api/baseApiLeads";
import { baseApiClients } from "../api/baseApiClients";
import { baseApiAuth } from "./../api/baseApiAuth";

const store = configureStore({
	reducer: {
		auth: authReducer,
		theme: themeReducer,
		[baseApiLeads.reducerPath]: baseApiLeads.reducer,
		[baseApiClients.reducerPath]: baseApiClients.reducer,
		[baseApiAuth.reducerPath]: baseApiAuth.reducer,
	},
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware().concat(
			baseApiAuth.middleware,
			baseApiLeads.middleware,
			baseApiClients.middleware,
		),
});

export default store;
