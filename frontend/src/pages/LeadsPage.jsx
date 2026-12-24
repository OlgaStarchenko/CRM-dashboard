import { useGetLeadsQuery } from "../api/baseApiLeads";
import { Header } from "../components/header/Header";
import { LeadsTable } from "./../components/leadsTable/LeadsTable";
import { Button } from "./../components/button/Button";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export function LeadsPage() {
	const { data, isLoading, error } = useGetLeadsQuery();

	const location = useLocation();
	const navigate = useNavigate();

	function openAddForm() {
		navigate("/leads/new", {
			state: { backgroundLocation: location },
		});
	}

	return (
		<div>
			<Header />
			<Button
				name={"+ Новая задача"}
				variant={"add"}
				onClick={openAddForm}
			/>
			<LeadsTable data={data} isLoading={isLoading} error={error} />
		</div>
	);
}
