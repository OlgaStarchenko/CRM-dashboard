import { useGetLeadsQuery } from "../../api/baseApiLeads";
import styles from "./stats.module.css";

export function Stats() {
	const { data } = useGetLeadsQuery();
	const leads = data || [];

	return (
		<div className={styles.stats}>
			<div className={styles.card}>
				<h2 className={styles.card__title}>Всего заявок</h2>
				<h3 className={styles.card__amount__all}>{leads.length}</h3>
			</div>

			<div className={styles.card}>
				<h2 className={styles.card__title}>Новые</h2>
				<h3 className={styles.card__amount__new}>
					{leads.filter((lead) => lead.status === "new").length}
				</h3>
			</div>

			<div className={styles.card}>
				<h2 className={styles.card__title}>В работе</h2>
				<h3 className={styles.card__amount__in__progress}>
					{
						leads.filter((lead) => lead.status === "in_progress")
							.length
					}
				</h3>
			</div>

			<div className={styles.card}>
				<h2 className={styles.card__title}>Завершено</h2>
				<h3 className={styles.card__amount__completed}>
					{leads.filter((lead) => lead.status === "completed").length}
				</h3>
			</div>
		</div>
	);
}
