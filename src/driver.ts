import { defineDatabaseDriver } from "@genius/workspace-plugin-sdk";

export default defineDatabaseDriver({
	driver: "neon",
	load: () => import("@neondatabase/serverless"),
});
