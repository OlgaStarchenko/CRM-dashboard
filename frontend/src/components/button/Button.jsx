import styles from "./button.module.css";

export function Button({ name, onClick, variant, type, disabled }) {
	return (
		<div className={styles.btn__container}>
			<button
				className={styles[`btn__${variant}`]}
				onClick={onClick}
				type={type}
				disabled={disabled}
			>
				{name}
			</button>
		</div>
	);
}
