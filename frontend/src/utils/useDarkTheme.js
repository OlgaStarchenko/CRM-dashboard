import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../redux/themeSlice";

export function useDarkTheme() {
	const isDark = useSelector((state) => state.theme.isDark);
	const dispatch = useDispatch();
	function setIsDark() {
		dispatch(toggleTheme());
	}

	return [isDark, setIsDark];
}
