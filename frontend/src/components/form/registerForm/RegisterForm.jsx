import styles from "./registerForm.module.css";
import { Input } from "./../../input/Input";
import { Button } from "./../../button/Button";

export function RegisterForm() {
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
