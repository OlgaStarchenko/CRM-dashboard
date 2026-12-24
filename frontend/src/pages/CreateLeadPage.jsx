import { useNavigate } from "react-router-dom";
import Modal from "../components/modal/Modal";
import { AddLead } from "./../components/form/addLead/AddLead";

export function CreateLeadPage() {
	const navigate = useNavigate();

	function handleClose() {
		navigate(-1);
	}
	return (
		<Modal title={"Создание задачи"} onClose={handleClose}>
			<AddLead onSuccess={handleClose} />
		</Modal>
	);
}
