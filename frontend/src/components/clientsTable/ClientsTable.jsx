import "./clientsTable.css";
import { ClientRow } from "../clientRow/ClientRow";
import { useGetClientsQuery } from "../../api/baseApiClients";
import { Loader } from "./../loader/Loader";

export function ClientsTable() {
	const { data, isLoading, error } = useGetClientsQuery();

	return (
		<div>
			{isLoading && <Loader />}
			{error && <p>Не удалось загрузить клиентов</p>}
			<table>
				<thead>
					<tr>
						<th>Имя</th>
						<th>Номер телефона</th>
						<th>Электронная почта</th>
						<th>Дата</th>
						<th>Действия</th>
					</tr>
				</thead>
				<tbody>
					{data?.map((client) => (
						<ClientRow key={client._id} client={client} />
					))}
				</tbody>
			</table>
		</div>
	);
}
