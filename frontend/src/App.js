import { MainPage } from "./pages/MainPage";
import { Routes, Route } from "react-router-dom";
import { NotFoundPage } from "./pages/NotFoundPage";
import { RegisterPage } from "./pages/RegisterPage";
import { AuthPage } from "./pages/AuthPage";
import { LeadsPage } from "./pages/LeadsPage";
import { LeadItemPage } from "./pages/LeadItemPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ClientsPage } from "./pages/ClientsPage";

export function App() {
	return (
		<>
			<Routes>
				<Route path="/" element={<MainPage />} />
				<Route path="/register" element={<RegisterPage />} />
				<Route path="/auth" element={<AuthPage />} />
				<Route path="/leads" element={<LeadsPage />} />
				<Route path="/clients" element={<ClientsPage />} />
				<Route path="/leads/:id" element={<LeadItemPage />} />
				<Route path="/profile" element={<ProfilePage />} />
				<Route path="*" element={<NotFoundPage />} />
			</Routes>
		</>
	);
}
