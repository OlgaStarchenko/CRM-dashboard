import styles from "./app.module.css";
import { Header } from "./components/header/Header";
import { LeadsTable } from "./components/leadsTable/LeadsTable";
import { Stats } from "./components/stats/Stats";
import { Loader } from "./components/loader/Loader";
import { Button } from "./components/button/Button";
import { NotFoundPage } from "./pages/NotFoundPage";

export function App() {
	return (
		<div className={styles.main__container}>
			<Header />
			<Loader />
			<Stats />
			<Button name={"+ Новая задача"} />
			{/* <LeadsTable /> */}
			<NotFoundPage />
		</div>
	);
}
