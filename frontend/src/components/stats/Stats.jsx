import styles from "./stats.module.css";

export function Stats() {
	return (
		<div className={styles.stats}>
			<div className={styles.card}>
				<h2 className={styles.card__title}>Всего заявок</h2>
				<h3 className={styles.card__amount__all}>12</h3>
			</div>

			<div className={styles.card}>
				<h2 className={styles.card__title}>В работе</h2>
				<h3 className={styles.card__amount__in__progress}>8</h3>
			</div>

			<div className={styles.card}>
				<h2 className={styles.card__title}>Завершено</h2>
				<h3 className={styles.card__amount__completed}>16</h3>
			</div>
		</div>
	);
}
