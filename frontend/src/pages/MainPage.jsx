import styles from "../app.module.css";
import { Header } from "./../components/header/Header";
import { Stats } from "./../components/stats/Stats";
import { Button } from "./../components/button/Button";
import { LeadsTable } from "./../components/leadsTable/LeadsTable";
import { useGetLeadsQuery } from "../api/baseApiLeads";
import { useLocation, useNavigate } from "react-router-dom";

export function MainPage() {
	const { data, isLoading, error } = useGetLeadsQuery();

	const location = useLocation();
	const navigate = useNavigate();

	function openAddForm() {
		navigate("/leads/new", {
			state: { backgroundLocation: location },
		});
	}

	return (
		<div className={styles.main__container}>
			<Header />
			<Stats />
			<Button
				name={"+ Новая задача"}
				variant={"add"}
				onClick={openAddForm}
			/>
			<h2 className={styles.main__title}>Последние три заявки</h2>
			<Button
				name={"Посмотреть все"}
				variant={"add"}
				onClick={() => navigate("/leads")}
			/>
			<LeadsTable
				data={data?.slice(0, 3) || []}
				isLoading={isLoading}
				error={error}
			/>
		</div>
	);
}
