import styles from "./profile.module.css";
import { useSelector } from "react-redux";

export function Profile() {
	const user = useSelector((state) => state.auth.user);
	return (
		<div className={styles.container}>
			<h2>Пользователь: {user.name}</h2>
			<h2>Электронная почта: {user.email}</h2>
		</div>
	);
}
