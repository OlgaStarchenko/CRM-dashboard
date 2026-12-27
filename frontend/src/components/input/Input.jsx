import styles from "./input.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

export function Input({
	name,
	title,
	value,
	onChange,
	type,
	showPassword,
	togglePassword,
}) {
	return (
		<div className={styles.div}>
			<div className={styles.input__password}>
				<label htmlFor={name} className={styles.label}>
					{title}
				</label>
				<div className={styles.input__password}>
					<input
						className={styles.input}
						id={name}
						name={name}
						type={type}
						value={value}
						onChange={onChange}
					/>
					{togglePassword && (
						<button
							type="button"
							className={styles.show__password}
							onClick={togglePassword}
						>
							{showPassword ? (
								<FontAwesomeIcon icon={faEyeSlash} />
							) : (
								<FontAwesomeIcon icon={faEye} />
							)}
						</button>
					)}
				</div>
			</div>
		</div>
	);
}
