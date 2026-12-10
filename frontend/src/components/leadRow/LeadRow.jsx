import styles from "./leadRow.module.css";
import { getStatusLabel } from "../../utils/getStatusLabel";
import { Button } from "./../button/Button";

export function LeadRow({ lead }) {
	return (
		<tr>
			<td>{lead.name}</td>
			<td>{lead.service}</td>
			<td>
				<span className={styles[lead.status]}>
					{getStatusLabel(lead.status)}
				</span>
			</td>
			<td>{lead.price}</td>
			<td>{lead.created_at}</td>
			<td>
				<div>
					<Button name={"Редактировать"} />
					<Button name={"Удалить"} />
				</div>
			</td>
		</tr>
	);
}
