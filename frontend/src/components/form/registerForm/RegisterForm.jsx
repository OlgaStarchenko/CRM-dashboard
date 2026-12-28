import styles from "./registerForm.module.css";
import { Input } from "./../../input/Input";
import { Button } from "./../../button/Button";
import { useState } from "react";
import { useRegisterMutation } from "../../../api/baseApiAuth";
import { useNavigate } from "react-router-dom";
import { Loader } from "./../../loader/Loader";

export function RegisterForm() {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		password: "",
		repeatPassword: "",
	});

	const [showPassword, setShowPassword] = useState(false);

	const [register, { isLoading, error }] = useRegisterMutation();

	const [errorMessage, setErrorMessage] = useState(null);

	const navigate = useNavigate();

	function handleChange(event) {
		const { name, value } = event.target;

		setFormData({
			...formData,
			[name]: value,
		});

		setErrorMessage(null);
	}

	async function handleSubmit(event) {
		event.preventDefault();

		if (formData.password !== formData.repeatPassword) {
			setErrorMessage("Пароли не совпадают");
			return;
		}

		try {
			const userData = await register({
				name: formData.name,
				email: formData.email,
				password: formData.password,
			}).unwrap();
			handleAuth();

			console.log("Пользователь зарегистрирован:", userData);

			setFormData({
				name: "",
				email: "",
				password: "",
				repeatPassword: "",
			});
		} catch (error) {
			console.log("Ошибка регистрации:", error);
		}
	}

	function handleAuth() {
		navigate("/auth");
	}

	function togglePassword() {
		setShowPassword((prev) => !prev);
	}
	return (
		<div className={styles.container}>
			<form className={styles.form__container} onSubmit={handleSubmit}>
				<h2 className={styles.form__title}>Регистрация</h2>

				<Input
					name="name"
					title="Имя"
					value={formData.name}
					onChange={handleChange}
					type="text"
				/>

				<Input
					name="email"
					title="Почта"
					value={formData.email}
					onChange={handleChange}
					type="email"
				/>

				<Input
					type={showPassword ? "text" : "password"}
					name="password"
					title="Пароль"
					value={formData.password}
					onChange={handleChange}
					showPassword={showPassword}
					togglePassword={togglePassword}
				/>

				<Input
					type={showPassword ? "text" : "password"}
					name="repeatPassword"
					title="Повторите пароль"
					value={formData.repeatPassword}
					onChange={handleChange}
					showPassword={showPassword}
					togglePassword={togglePassword}
				/>

				{error && (
					<p className={styles.error__message}>
						{error.data?.message || "Ошибка регистрации"}
					</p>
				)}

				{errorMessage && (
					<p className={styles.error__message}>{errorMessage}</p>
				)}

				<Button
					name={isLoading ? "Регистрация..." : "Отправить"}
					variant="send"
					type="submit"
					disabled={isLoading}
				/>

				<Button
					name="Вход"
					variant="send"
					type="button"
					onClick={handleAuth}
				/>
			</form>
			{isLoading && <Loader />}
		</div>
	);
}
