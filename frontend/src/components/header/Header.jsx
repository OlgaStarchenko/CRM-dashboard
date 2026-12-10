import styles from "./header.module.css";

export function Header() {
	return (
		<div className={styles.header}>
			<div className={styles.header__title}>
				<h1 className={styles.header__title__left}>CRM Dashboard</h1>
				<h2 className={styles.header__title__right}>
					Дипломный проект
				</h2>
			</div>

			<div className={styles.header__menu}>
				<h3 className={styles.title__menu}>Обзор</h3>
				<h3 className={styles.title__menu}>Заявки</h3>
				<h3 className={styles.title__menu}>Клиенты</h3>
				<h3 className={styles.title__menu}>Профиль</h3>
			</div>
		</div>
	);
}
