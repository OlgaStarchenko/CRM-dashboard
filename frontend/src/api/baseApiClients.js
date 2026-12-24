import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseApiClients = createApi({
	reducerPath: "clientsApi",
	tagTypes: ["Clients"],
	baseQuery: fetchBaseQuery({
		baseUrl: "http://localhost:5000/api",
		prepareHeaders: (headers, { getState }) => {
			const token = getState().auth.token;

			if (token) {
				headers.set("Authorization", `Bearer ${token}`);
			}

			return headers;
		},
	}),
	endpoints: (builder) => ({
		getClients: builder.query({
			query: () => "/clients",
			providesTags: ["Clients"],
		}),

		createClient: builder.mutation({
			query: (newClient) => ({
				url: "/clients",
				method: "POST",
				body: newClient,
			}),
			invalidatesTags: ["Clients"],
		}),

		updateClient: builder.mutation({
			query: ({ id, ...updatedClient }) => ({
				url: `/clients/${id}`,
				method: "PATCH",
				body: updatedClient,
			}),
			invalidatesTags: ["Clients"],
		}),

		deleteClient: builder.mutation({
			query: (id) => ({
				url: `/clients/${id}`,
				method: "DELETE",
			}),
			invalidatesTags: ["Clients"],
		}),
	}),
});
export const {
	useGetClientsQuery,
	useCreateClientMutation,
	useUpdateClientMutation,
	useDeleteClientMutation,
} = baseApiClients;
