import styles from "./leadRow.module.css";
import { getStatusLabel } from "../../utils/getStatusLabel";
import { useNavigate } from "react-router-dom";

export function LeadRow({ lead }) {
	const navigate = useNavigate();

	return (
		<tr onClick={() => navigate(`/leads/${lead._id}`)}>
			<td>{lead.clientId?.name}</td>
			<td>{lead.title}</td>
			<td className={styles.lead__status}>
				<span className={styles[lead.status]}>
					{getStatusLabel(lead.status)}
				</span>
			</td>
		</tr>
	);
}
