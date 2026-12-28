import styles from "./addLead.module.css";
import { Input } from "../../input/Input";
import { Button } from "../../button/Button";
import { Select } from "../../select/Select";
import { useCreateLeadMutation } from "../../../api/baseApiLeads";
import { useGetClientsQuery } from "../../../api/baseApiClients";
import { useState } from "react";
import { statusOptions } from "./../../../utils/statusOptions";
import { TextArea } from "../../textArea/TextArea";

export function AddLead({ onSuccess }) {
	const [formData, setFormData] = useState({
		title: "",
		description: "",
		status: "new",
		clientId: "",
	});

	const [createLead, { isLoading }] = useCreateLeadMutation();
	const [validationError, setValidationError] = useState(false);
	const { data } = useGetClientsQuery();

	const clients =
		data?.map((client) => ({
			value: client._id,
			label: client.name,
		})) || [];

	function handleOnChange(event) {
		const { name, value } = event.target;

		setFormData({
			...formData,
			[name]: value,
		});
	}

	async function handleSubmit(event) {
		event.preventDefault();
		if (!formData.description || !formData.title) {
			setValidationError("Заполните поля");
			return;
		} else if (!formData.clientId) {
			setValidationError("Выберите клиента");
			return;
		}
		try {
			await createLead(formData).unwrap();
			onSuccess();
		} catch (error) {
			setValidationError("Ошибка создания задачи:");
		}
	}

	return (
		<div className={styles.container}>
			<form className={styles.form__container} onSubmit={handleSubmit}>
				<Input
					title={"Название задачи"}
					name={"title"}
					value={formData.title}
					onChange={handleOnChange}
				/>
				<TextArea
					title={"Описание задачи"}
					name={"description"}
					value={formData.description}
					onChange={handleOnChange}
				></TextArea>

				<div className={styles.client__options}>
					<Select
						title={"Клиент"}
						name={"clientId"}
						options={[
							{
								label: "Выберите клиента",
								value: "",
							},
							...clients,
						]}
						onChange={handleOnChange}
					/>
				</div>
				<Select
					title={"Статус"}
					name={"status"}
					value={formData.status}
					options={statusOptions}
					onChange={handleOnChange}
				/>

				{validationError && (
					<p className={styles.error__message}>{validationError}</p>
				)}

				<Button
					name={"Создать"}
					variant={"send"}
					type="submit"
					disabled={isLoading}
				/>
			</form>
		</div>
	);
}
