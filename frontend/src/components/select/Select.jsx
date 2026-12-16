import styles from "./select.module.css";

export function Select({ title, name, options, onChange }) {
	return (
		<div>
			<label className={styles.label} htmlFor={name}>
				{title}
			</label>
			<select className={styles.select} id={name} onChange={onChange}>
				{options.map((option) => (
					<option key={option.value} value={option.value}>
						{option.label}
					</option>
				))}
			</select>
		</div>
	);
}
