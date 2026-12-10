import styles from "./notFound.module.css";

export function NotFound({ title, numberError }) {
	return (
		<div className={styles.container}>
			<h2>{title}</h2>
			<h1>{numberError}</h1>
		</div>
	);
}
