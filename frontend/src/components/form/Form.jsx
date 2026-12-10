import styles from "./form.module.css";

export function Form() {
	return (
		<div className={styles.container}>
			<form className={styles.form__container}>
				<label htmlFor="login">Логин</label>
				<input id="login" type="login" />

				<label htmlFor="password">Логин</label>
				<input id="password" type="password" />

				<button className={styles.btn__send}>Отправить</button>
			</form>
		</div>
	);
}
