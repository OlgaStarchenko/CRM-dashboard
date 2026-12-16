import styles from "./button.module.css";

export function Button({ name, onClick, variant }) {
	return (
		<div className={styles.btn__container}>
			<button className={styles[`btn__${variant}`]} onClick={onClick}>
				{name}
			</button>
		</div>
	);
}
