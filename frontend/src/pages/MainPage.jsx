import styles from "../app.module.css";
import { Header } from "./../components/header/Header";
import { Stats } from "./../components/stats/Stats";
import { Button } from "./../components/button/Button";

export function MainPage() {
	return (
		<div className={styles.main__container}>
			<Header />
			<Stats />
			<Button name={"+ Новая задача"} variant={"add"} />
		</div>
	);
}
