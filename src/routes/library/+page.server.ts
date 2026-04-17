import { db } from "$lib/data/database";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params }) => {
	console.log({ db: db });
};
