import styles from "./input.module.css";

export function Input({ name, title, value, onChange, type }) {
	return (
		<div className={styles.div}>
			<label htmlFor={name} className={styles.label}>
				{title}
			</label>
			<input
				className={styles.input}
				id={name}
				name={name}
				type={type}
				value={value}
				onChange={onChange}
			/>
		</div>
	);
}
