import styles from "./addForm.module.css";
import { Input } from "./../../input/Input";
import { Button } from "../../button/Button";
import { Select } from "../../select/Select";

export function AddForm() {
	const statusOptions = [
		{ value: "new", label: "Новая" },
		{ value: "in_progress", label: "В работе" },
		{ value: "done", label: "Завершена" },
	];

	return (
		<div className={styles.container}>
			<h2 className={styles.title}>Добавить задачу</h2>

			<form className={styles.form__container}>
				<Input title={"ФИО клиента"} name={"name"} />
				<Input title={"Услуга"} name={"service"} />
				<Input title={"Цена"} name={"service"} />
				<Select
					title={"Статус"}
					name={"status"}
					options={statusOptions}
				/>
				<Button name={"Создать"} variant={"send"} />
				<Button name={"Отменить"} variant={"send"} />
			</form>
		</div>
	);
}
