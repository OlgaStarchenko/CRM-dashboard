import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./baseQuery";

export const baseApiClients = createApi({
	reducerPath: "clientsApi",
	tagTypes: ["Clients"],
	baseQuery,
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
