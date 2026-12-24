import "./leadsTable.css";
import { LeadRow } from "../leadRow/LeadRow";
import { Loader } from "./../loader/Loader";

export function LeadsTable({ data, isLoading, error }) {
	if (isLoading) {
		return <Loader />;
	}
	if (error) {
		return <p>Не удалось загрузить заявки</p>;
	}

	return (
		<div>
			<table>
				<thead>
					<tr>
						<th>Имя</th>
						<th>Услуга</th>
						<th>Статус</th>
					</tr>
				</thead>
				<tbody>
					{data.map((lead) => (
						<LeadRow key={lead._id} lead={lead} />
					))}
				</tbody>
			</table>
		</div>
	);
}
