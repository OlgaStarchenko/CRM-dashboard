import styles from "./header.module.css";
import { NavLink } from "react-router-dom";

export function Header() {
	return (
		<div className={styles.header}>
			<div className={styles.header__title}>
				<h1 className={styles.header__title__left}>CRM Dashboard</h1>
				<h2 className={styles.header__title__right}>
					Дипломный проект
				</h2>
			</div>

			<div>
				<ul className={styles.header__menu}>
					<li>
						<NavLink
							to="/"
							end
							className={({ isActive }) =>
								isActive ? styles.active : styles.link
							}
						>
							Обзор
						</NavLink>
					</li>
					<li>
						<NavLink
							to={"/leads"}
							className={({ isActive }) =>
								isActive ? styles.active : styles.link
							}
						>
							Заявки
						</NavLink>
					</li>
					<li>
						<NavLink
							to={"/clients"}
							className={({ isActive }) =>
								isActive ? styles.active : styles.link
							}
						>
							Клиенты
						</NavLink>
					</li>
					<li>
						<NavLink
							to={"/profile"}
							className={({ isActive }) =>
								isActive ? styles.active : styles.link
							}
						>
							Профиль
						</NavLink>
					</li>
				</ul>
			</div>
		</div>
	);
}
