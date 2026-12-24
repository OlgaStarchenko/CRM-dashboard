import { useNavigate } from "react-router-dom";
import Modal from "../components/modal/Modal";
import { AddClient } from "../components/form/addClient/AddClient";

export function CreateClientPage() {
	const navigate = useNavigate();

	function handleClose() {
		navigate(-1);
	}
	return (
		<Modal title={"Создание клиента"} onClose={handleClose}>
			<AddClient onSuccess={handleClose} />
		</Modal>
	);
}
