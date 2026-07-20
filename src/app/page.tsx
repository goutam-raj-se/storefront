import { routes } from "@/config/routes";
import { redirect } from "next/navigation";

// The storefront has no public home page yet — land everyone on sign-in;
// the proxy bounces already-signed-in patients to the dashboard.
export default function Page() {
	redirect(routes.auth.signIn);
}
