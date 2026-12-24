import { Header } from "../components/header/Header";
import { Button } from "../components/button/Button";
import { ClientsTable } from "./../components/clientsTable/ClientsTable";
import { useLocation, useNavigate } from "react-router-dom";

export function ClientsPage() {
	const location = useLocation();
	const navigate = useNavigate();

	function openAddForm() {
		navigate("/clients/new", {
			state: { backgroundLocation: location },
		});
	}

	return (
		<>
			<Header />
			<Button
				name={"+ Добавить клиента"}
				variant={"add"}
				onClick={openAddForm}
			/>
			<ClientsTable />
		</>
	);
}
