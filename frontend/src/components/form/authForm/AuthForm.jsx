import { Button } from "../../button/Button";
import { Input } from "../../input/Input";
import styles from "./authForm.module.css";

export function AuthForm() {
	return (
		<div className={styles.container}>
			<form className={styles.form__container}>
				<Input name={"login"} title={"Логин"} />
				{/* <h3 className={styles.error__message}>Ошибка</h3> */}

				<Input name={"password"} title={"Пароль"} />
				{/* <h3 className={styles.error__message}>Ошибка</h3> */}

				<Button name={"Отправить"} variant={"send"} />
			</form>
		</div>
	);
}
