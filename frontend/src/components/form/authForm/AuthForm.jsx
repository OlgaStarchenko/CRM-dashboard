import styles from "./authForm.module.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useLoginMutation } from "../../../api/baseApiAuth";
import { setUser } from "../../../redux/authSlice";
import { Button } from "../../button/Button";
import { Input } from "../../input/Input";
import { Loader } from "./../../loader/Loader";

export function AuthForm() {
	const [showPassword, setShowPassword] = useState(false);

	const [formData, setFormData] = useState({
		email: "",
		password: "",
	});

	const [login, { isLoading, error }] = useLoginMutation();

	const dispatch = useDispatch();

	const navigate = useNavigate();

	function handleChange(event) {
		const { name, value } = event.target;

		setFormData({
			...formData,
			[name]: value,
		});
	}

	async function handleSubmit(event) {
		event.preventDefault();

		try {
			const userData = await login(formData).unwrap();

			localStorage.setItem("token", userData.token);
			localStorage.setItem(
				"user",
				JSON.stringify({
					id: userData.id,
					email: userData.email,
					name: userData.name,
				}),
			);

			dispatch(setUser(userData));
			navigate("/");
		} catch (error) {
			console.log("Ошибка авторизации:", error);
		}
	}

	function handleRegister() {
		navigate("/register");
	}

	function togglePassword() {
		setShowPassword((prev) => !prev);
	}

	return (
		<div className={styles.container}>
			<form className={styles.form__container} onSubmit={handleSubmit}>
				<h2 className={styles.form__title}>Вход</h2>
				<Input
					type="email"
					name={"email"}
					title={"Почта"}
					value={formData.email}
					onChange={handleChange}
				/>

				<Input
					type={showPassword ? "text" : "password"}
					name={"password"}
					title={"Пароль"}
					value={formData.password}
					onChange={handleChange}
					togglePassword={togglePassword}
					showPassword={showPassword}
				/>

				{error && (
					<p className={styles.error__message}>
						{error.data?.message || "Ошибка авторизации"}
					</p>
				)}

				<Button
					name={isLoading ? "Входим..." : "Отправить"}
					variant={"send"}
					type="submit"
					disabled={isLoading}
				/>
				<Button
					name={"Регистрация"}
					variant={"send"}
					type="button"
					onClick={handleRegister}
				/>
			</form>
			{isLoading && <Loader />}
		</div>
	);
}
