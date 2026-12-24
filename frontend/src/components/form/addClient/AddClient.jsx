import styles from "./addClient.module.css";
import { useState } from "react";
import { useCreateClientMutation } from "../../../api/baseApiClients";
import { Input } from "./../../input/Input";
import { Button } from "./../../button/Button";
import { Loader } from "./../../loader/Loader";

export function AddClient({ onSuccess }) {
	const [formData, setFormData] = useState({
		name: "",
		phone: "",
		email: "",
	});

	const [createClient, { isLoading }] = useCreateClientMutation();

	function handleOnChange(event) {
		const { name, value } = event.target;

		setFormData({
			...formData,
			[name]: value,
		});
	}

	async function handleSubmit(event) {
		event.preventDefault();

		try {
			const newClient = await createClient(formData).unwrap();
			onSuccess(newClient);
		} catch (error) {
			console.error("Ошибка создания клиента:", error);
		}
	}

	return (
		<div className={styles.container}>
			<form className={styles.form__container} onSubmit={handleSubmit}>
				<Input
					title={"Имя клиента"}
					type="text"
					name={"name"}
					value={formData.name}
					onChange={handleOnChange}
				/>
				<Input
					title={"Номер телефона"}
					type="tel"
					name={"phone"}
					value={formData.phone}
					onChange={handleOnChange}
				/>

				<Input
					title={"Почта клиента"}
					type="email"
					name={"email"}
					value={formData.email}
					onChange={handleOnChange}
				/>

				<Button
					name={"Создать"}
					variant={"send"}
					type="submit"
					disabled={isLoading}
				/>
			</form>
			{isLoading && <Loader />}
		</div>
	);
}
