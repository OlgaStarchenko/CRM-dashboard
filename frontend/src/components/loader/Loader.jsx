import styles from "./loader.module.css";
import { useDarkTheme } from "./../../utils/useDarkTheme";

export function Loader() {
	const [isDark] = useDarkTheme();

	return <div className={isDark ? styles.dark : styles.light}></div>;
}
