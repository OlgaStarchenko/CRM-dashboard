import "./leadsTable.css";
import { LeadRow } from "../leadRow/LeadRow";

const leads = [
	{
		id: "001",
		name: "Ольга Свиридова",
		service: "Дизайн",
		status: "new",
		price: "20 000",
		created_at: "12.10.2026",
	},
	{
		id: "002",
		name: "Ирина Петрова",
		service: "Дизайн",
		status: "new",
		price: "35 000",
		created_at: "22.10.2026",
	},
];

export function LeadsTable() {
	return (
		<div>
			<table>
				<thead>
					<tr>
						<th>Имя</th>
						<th>Услуга</th>
						<th>Статус</th>
						<th>Цена</th>
						<th>Дата</th>
						<th>Действия</th>
					</tr>
				</thead>
				<tbody>
					{leads.map((lead) => (
						<LeadRow key={lead.id} lead={lead} />
					))}
				</tbody>
			</table>
		</div>
	);
}
