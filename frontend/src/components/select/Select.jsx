import styles from "./select.module.css";

export function Select({ title, name, options, onChange, value }) {
	return (
		<div>
			<label className={styles.label} htmlFor={name}>
				{title}
			</label>
			<select
				className={styles.select}
				id={name}
				name={name}
				value={value}
				onChange={onChange}
			>
				{options.map((option) => (
					<option key={option.value} value={option.value}>
						{option.label}
					</option>
				))}
			</select>
		</div>
	);
}
