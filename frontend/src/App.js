import styles from "./app.module.css";
import { MainPage } from "./pages/MainPage";
import { Routes, Route, useLocation, matchPath } from "react-router-dom";
import { NotFoundPage } from "./pages/NotFoundPage";
import { RegisterPage } from "./pages/RegisterPage";
import { AuthPage } from "./pages/AuthPage";
import { LeadsPage } from "./pages/LeadsPage";
import { LeadItemPage } from "./pages/LeadItemPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ClientsPage } from "./pages/ClientsPage";
import { ProtectedRoute } from "./components/protectedRoute/ProtectedRoute";
import { PublicRoute } from "./components/publicRoute/PublicRoute";
import { CreateClientPage } from "./pages/CreateClientPage";
import { CreateLeadPage } from "./pages/CreateLeadPage";
import { useDarkTheme } from "./utils/useDarkTheme";

export function App() {
	const location = useLocation();

	const isClientModal = matchPath("/clients/new", location.pathname);

	const isRequestModal =
		matchPath("/leads/new", location.pathname) ||
		matchPath("/leads/new/client", location.pathname);

	const isModal = isClientModal || isRequestModal;

	const backgroundLocation =
		location.state?.backgroundLocation ||
		(isRequestModal ? "/leads" : "/clients");

	const [isDark] = useDarkTheme();

	return (
		<div className={isDark ? styles.dark : styles.light}>
			<Routes location={isModal ? backgroundLocation : location}>
				<Route element={<ProtectedRoute />}>
					<Route path="/" element={<MainPage />} />
					<Route path="/leads" element={<LeadsPage />} />
					<Route path="/clients" element={<ClientsPage />} />
					<Route path="/leads/:id" element={<LeadItemPage />} />
					<Route path="/profile" element={<ProfilePage />} />
				</Route>

				<Route element={<PublicRoute />}>
					<Route path="/register" element={<RegisterPage />} />
					<Route path="/auth" element={<AuthPage />} />
				</Route>

				<Route path="*" element={<NotFoundPage />} />
			</Routes>

			{isModal && (
				<Routes>
					<Route path="/clients/new" element={<CreateClientPage />} />
					<Route path="/leads/new" element={<CreateLeadPage />} />
				</Routes>
			)}
		</div>
	);
}
