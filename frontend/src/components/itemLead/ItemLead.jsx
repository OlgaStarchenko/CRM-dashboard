import styles from "./itemLead.module.css";
import { Button } from "./../button/Button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {
	useDeleteLeadMutation,
	useUpdateLeadMutation,
} from "../../api/baseApiLeads";
import { Select } from "./../select/Select";
import { statusOptions } from "./../../utils/statusOptions";
import { Loader } from "./../loader/Loader";
import { Input } from "./../input/Input";
import { getStatusLabel } from "./../../utils/getStatusLabel";
import { TextArea } from "./../textArea/TextArea";

export function ItemLead({ data }) {
	const [isEditing, setIsEditing] = useState(false);

	const [updateLead, { isLoading: isLoadingUpdate, error: errorUpdate }] =
		useUpdateLeadMutation();
	const [deleteLead, { isLoading: isLoadingDelete, error: errorDelete }] =
		useDeleteLeadMutation();

	const [formData, setFormData] = useState({
		title: data.title,
		description: data.description,
		status: data.status,
	});

	const date = data
		? new Date(data.createdAt).toLocaleDateString("ru-RU")
		: "";

	const navigation = useNavigate();

	function handleBack() {
		navigation(-1);
	}

	function handleUpdate() {
		setIsEditing(true);
	}
	function handleChange(event) {
		const { name, value } = event.target;

		setFormData({
			...formData,
			[name]: value,
		});
	}

	async function handleSave() {
		try {
			const updatedLead = await updateLead({
				id: data._id,
				...formData,
			}).unwrap();

			setIsEditing(false);
		} catch (error) {
			console.error("Ошибка редактирования задачи:", error);
		}
	}

	function handleCancel() {
		setFormData({
			title: data.title,
			description: data.description,
			status: data.status,
		});
		setIsEditing(false);
	}

	async function handleDelete() {
		try {
			await deleteLead(data._id).unwrap();
			navigation(-1);
		} catch (error) {
			console.error("Ошибка удаления задачи:", error);
		}
	}
	return (
		<div className={styles.container}>
			{(isLoadingUpdate || isLoadingDelete) && <Loader />}
			<Button name={"Назад"} variant={"back"} onClick={handleBack} />
			<div className={styles.list}>
				{isEditing ? (
					<div className={styles.input__container}>
						<Input
							title="Название"
							name="title"
							value={formData.title}
							onChange={handleChange}
						/>

						<TextArea
							title={"Описание задачи"}
							name={"description"}
							value={formData.description}
							onChange={handleChange}
						></TextArea>

						<Select
							title="Статус"
							name="status"
							value={formData.status}
							onChange={handleChange}
							options={statusOptions}
						/>
					</div>
				) : (
					<>
						<p className={styles.item}>
							Название: {data?.title || ""}
						</p>

						<p className={styles.item}>
							Описание: {data?.description || ""}
						</p>

						<p className={styles.item}>
							Статус: {getStatusLabel(data?.status) || "new"}
						</p>
					</>
				)}

				<p className={styles.item}>Дата создания: {date}</p>
				<p className={styles.item}>
					Клиент: {data.clientId?.name || ""}
				</p>
				<p className={styles.item}>
					Номер телефона: {data.clientId?.phone || ""}
				</p>
				<p className={styles.item}>
					Электронная почта: {data.clientId?.email || ""}
				</p>
			</div>

			{errorUpdate && (
				<p className={styles.error__message}>
					Не удалось сохранить задачу
				</p>
			)}

			{errorDelete && (
				<p className={styles.error__message}>
					Не удалось удалить задачу
				</p>
			)}

			<div className={styles.btn}>
				{isEditing ? (
					<>
						<Button
							name={"Сохранить"}
							variant={"edit"}
							onClick={handleSave}
						/>
						<Button
							name={"Отмена"}
							variant={"edit"}
							onClick={handleCancel}
						/>
					</>
				) : (
					<Button
						name={"Редактировать"}
						variant={"edit"}
						onClick={handleUpdate}
					/>
				)}
				<Button
					name={"Удалить"}
					variant={"delete"}
					onClick={handleDelete}
				/>
			</div>
		</div>
	);
}
