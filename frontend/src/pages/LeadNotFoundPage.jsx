import { Link } from "react-router-dom";

export function LeadNotFoundPage() {
	return (
		<div>
			<h1>Задача не найдена</h1>
			<p>Возможно, задача была удалена или указан неверный адрес.</p>
			<Link to="/leads">Вернуться к списку задач</Link>
		</div>
	);
}
