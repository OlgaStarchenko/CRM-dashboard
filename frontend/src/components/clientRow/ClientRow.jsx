import styles from "./clientRow.module.css";
import { Button } from "./../button/Button";
import {
	useDeleteClientMutation,
	useUpdateClientMutation,
} from "../../api/baseApiClients";
import { useState } from "react";
import { Input } from "../input/Input";
import { Loader } from "./../loader/Loader";

export function ClientRow({ client }) {
	const [isEditing, setIsEditing] = useState(false);
	const [showError, setShowError] = useState(false);

	const [formData, setFormData] = useState({
		name: client.name,
		phone: client.phone,
		email: client.email,
	});

	const [deleteClient, { isLoading: isDeleting, error }] =
		useDeleteClientMutation();

	const [updateClient, { isLoading: isUpdating, error: errorMessage }] =
		useUpdateClientMutation();

	function handleChange(event) {
		const { name, value } = event.target;

		setFormData({
			...formData,
			[name]: value,
		});
	}

	async function handleDelete() {
		setShowError(false);
		try {
			await deleteClient(client._id).unwrap();
		} catch (error) {
			console.error("Ошибка удаления клиента:", error);
			setShowError(true);
		}
	}

	async function handleSave() {
		try {
			await updateClient({
				id: client._id,
				...formData,
			}).unwrap();

			setIsEditing(false);
		} catch (error) {
			setShowError(errorMessage);
			console.error("Ошибка редактирования клиента:", error);
		}
	}

	return (
		<>
			{(isUpdating || isDeleting) && <Loader />}
			{error && showError && (
				<tr>
					<td colSpan="5">
						<div className={styles.error__message__container}>
							{error.data?.message ||
								"Не удалось удалить клиента"}
							<Button
								name={"OK"}
								variant={"edit"}
								onClick={() => setShowError(false)}
							/>
						</div>
					</td>
				</tr>
			)}
			<tr>
				<td>
					{isEditing ? (
						<Input
							name="name"
							value={formData.name}
							onChange={handleChange}
						/>
					) : (
						client?.name
					)}
				</td>

				<td>
					{isEditing ? (
						<Input
							name="phone"
							type="tel"
							value={formData.phone}
							onChange={handleChange}
						/>
					) : (
						client.phone
					)}
				</td>

				<td>
					{isEditing ? (
						<Input
							name="email"
							type="email"
							value={formData.email}
							onChange={handleChange}
						/>
					) : (
						client.email
					)}
				</td>
				<td>
					{new Date(client.createdAt).toLocaleDateString("ru-RU")}
				</td>
				<td>
					<div className={styles.row__btn}>
						{isEditing ? (
							<>
								<Button
									name="Сохранить"
									variant="edit"
									onClick={handleSave}
									disabled={isUpdating}
								/>
								<Button
									name="Отмена"
									variant="edit"
									onClick={() => {
										setFormData({
											name: client.name,
											phone: client.phone,
											email: client.email,
										});
										setIsEditing(false);
									}}
								/>
							</>
						) : (
							<Button
								variant="edit"
								name="Редактировать"
								onClick={() => setIsEditing(true)}
							/>
						)}
						<Button
							variant={"delete"}
							name={"Удалить"}
							onClick={handleDelete}
							disabled={isDeleting}
						/>
					</div>
				</td>
			</tr>
		</>
	);
}
