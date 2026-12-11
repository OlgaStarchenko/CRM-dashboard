export const initialState = {
	client: {
		id: "",
		name: "",
		clientLeads: [],
	},
	clients: [],
	lead: {
		id: "",
		name: "",
		service: "",
		status: "new",
		price: "",
		created_at: "",
	},
	leads: [],
	options: {
		isLoaded: false,
		isAdded: false,
		isUpdated: false,
		isDeleted: false,
	},
};

export const reducer = (state = initialState, action) => {
	switch (action.type) {
		case "add_lead": {
			return state;
		}
		default: {
			return state;
		}
	}
};
