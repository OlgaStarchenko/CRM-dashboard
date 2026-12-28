import styles from "../app.module.css";
import { useParams } from "react-router-dom";
import { useGetLeadByIdQuery } from "../api/baseApiLeads";
import { Loader } from "./../components/loader/Loader";
import { Header } from "./../components/header/Header";
import { ItemLead } from "../components/itemLead/ItemLead";
import { LeadNotFoundPage } from "./LeadNotFoundPage";

export function LeadItemPage() {
	const { id } = useParams();
	const { data, isLoading, error } = useGetLeadByIdQuery(id);

	return (
		<div>
			<Header />

			{isLoading && <Loader />}
			{error &&
				(error?.status === 404 ? (
					<LeadNotFoundPage />
				) : (
					<p className={styles.main__title}>
						Не удалось загрузить задачу
					</p>
				))}

			{data && <ItemLead data={data} />}
		</div>
	);
}
