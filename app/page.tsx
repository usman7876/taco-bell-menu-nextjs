import { redirect } from "next/navigation";

/** Country-first routing: the root always sends visitors to the US menu. */
export default function RootPage() {
  redirect("/us");
}
