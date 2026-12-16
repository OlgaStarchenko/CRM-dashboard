import styles from "./input.module.css";

export function Input({ name, title }) {
	return (
		<div className={styles.div}>
			<label htmlFor={name} className={styles.label}>
				{title}
			</label>
			<input id={name} type={name} className={styles.input} />
		</div>
	);
}
