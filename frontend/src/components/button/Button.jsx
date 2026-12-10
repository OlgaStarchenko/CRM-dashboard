import styles from "./button.module.css";

export function Button({ name, onClick }) {
	return (
		<div className={styles.btn__container}>
			<button className={styles.btn} onClick={onClick}>
				{name}
			</button>
		</div>
	);
}
