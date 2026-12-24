import { useParams } from "react-router-dom";
import { useGetLeadByIdQuery } from "../api/baseApiLeads";
import { Loader } from "./../components/loader/Loader";
import { Header } from "./../components/header/Header";
import { ItemLead } from "../components/itemLead/ItemLead";

export function LeadItemPage() {
	const { id } = useParams();
	const { data, isLoading, error } = useGetLeadByIdQuery(id);

	return (
		<div>
			<Header />

			{isLoading && <Loader />}
			{error && <p>Не удалось загрузить заявку</p>}

			{data && <ItemLead data={data} />}
		</div>
	);
}
