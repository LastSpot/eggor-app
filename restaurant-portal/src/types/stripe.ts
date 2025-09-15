export type RecentInvoice = {
	id: string;
	amount: number | null;
	date: string;
	due_date: number | null | undefined;
	status: string | null;
};
