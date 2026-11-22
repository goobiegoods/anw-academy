import { redirect } from "next/navigation";
/** Letters & Coursework now lives at /dashboard/letters. */
export default function AssignmentsRedirect() { redirect("/dashboard/letters"); }
