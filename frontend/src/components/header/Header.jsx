import styles from "./header.module.css";
import { NavLink } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../redux/authSlice";
import { Button } from "./../button/Button";
import { useDarkTheme } from "../../utils/useDarkTheme";
import { baseApiLeads } from "../../api/baseApiLeads";
import { baseApiClients } from "../../api/baseApiClients";
import { baseApiAuth } from "../../api/baseApiAuth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faMoon,
	faRightFromBracket,
	faSun,
} from "@fortawesome/free-solid-svg-icons";

export function Header() {
	const dispatch = useDispatch();
	const [isDark, setIsDark] = useDarkTheme();

	function handleLogout() {
		localStorage.removeItem("token");
		localStorage.removeItem("user");

		dispatch(logout());

		dispatch(baseApiLeads.util.resetApiState());
		dispatch(baseApiClients.util.resetApiState());
		dispatch(baseApiAuth.util.resetApiState());
	}

	return (
		<div className={styles.header}>
			<div className={styles.header__title}>
				<h1 className={styles.header__title__left}>CRM Dashboard</h1>
				<h2 className={styles.header__title__right}>
					Дипломный проект
				</h2>
			</div>

			<div className={styles.header__menu__container}>
				<div className={styles.header__menu__left}>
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

				<div className={styles.header__menu__right}>
					<ul className={styles.header__menu}>
						<>
							<Button
								name={
									isDark ? (
										<FontAwesomeIcon icon={faSun} />
									) : (
										<FontAwesomeIcon icon={faMoon} />
									)
								}
								type="button"
								variant="logout"
								onClick={setIsDark}
							/>
							<Button
								name={
									<FontAwesomeIcon
										icon={faRightFromBracket}
									/>
								}

								type="button"
								variant="logout"
								onClick={handleLogout}
							/>
						</>
					</ul>
				</div>
			</div>
		</div>
	);
}
