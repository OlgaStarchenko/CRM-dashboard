import styles from "./textArea.module.css";

export function TextArea({ name, title, value, onChange }) {
	return (
		<div className={styles.container}>
			<label className={styles.label} htmlFor={name}>
				{title}
			</label>
			<textarea
				className={styles.textArea}
				name={name}
				id={name}
				value={value}
				onChange={onChange}
			></textarea>
		</div>
	);
}
