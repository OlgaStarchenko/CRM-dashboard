import { useEffect, useRef } from "react";
import styles from "./modal.module.css";
import { Button } from "./../button/Button";

export default function Modal({ children, title, onClose, hidden = false }) {
	const dialogRef = useRef(null);

	useEffect(() => {
		const dialog = dialogRef.current;

		if (hidden) {
			dialog.close();
		} else {
			dialog.showModal();
		}
	}, [hidden]);

	return (
		<dialog
			ref={dialogRef}
			className={styles.modal}
			onCancel={(event) => {
				event.preventDefault();
				onClose();
			}}
		>
			<div className={styles.btn__container}>
				<Button
					variant={"close"}
					onClick={onClose}
					type="button"
					name={"X"}
				/>
			</div>
			<h2 className={styles.title}>{title}</h2>

			{children}
		</dialog>
	);
}
