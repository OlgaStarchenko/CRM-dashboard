import { Link } from "react-router-dom";

export function LeadNotFoundPage() {
	return (
		<div>
			<h1>Лид не найден</h1>
			<p>Возможно, лид был удалён или указан неверный адрес.</p>
			<Link to="/leads">Вернуться к списку лидов</Link>
		</div>
	);
}
