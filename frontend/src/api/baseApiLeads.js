import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseApiLeads = createApi({
	reducerPath: "leadsApi",
	tagTypes: ["Leads"],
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
		getLeads: builder.query({
			query: () => "/requests",
			providesTags: ["Leads"],
		}),

		getLeadById: builder.query({
			query: (id) => `/requests/${id}`,
			providesTags: ["Leads"],
		}),

		createLead: builder.mutation({
			query: (newLead) => ({
				url: "/requests",
				method: "POST",
				body: newLead,
			}),
			invalidatesTags: ["Leads"],
		}),

		updateLead: builder.mutation({
			query: ({ id, ...updateLead }) => ({
				url: `/requests/${id}`,
				method: "PATCH",
				body: updateLead,
			}),
			invalidatesTags: ["Leads"],
		}),

		deleteLead: builder.mutation({
			query: (id) => ({
				url: `/requests/${id}`,
				method: "DELETE",
			}),
			invalidatesTags: ["Leads"],
		}),
	}),
});
export const {
	useGetLeadsQuery,
	useGetLeadByIdQuery,
	useCreateLeadMutation,
	useUpdateLeadMutation,
	useDeleteLeadMutation,
} = baseApiLeads;
