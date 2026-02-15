import { redirect } from "next/navigation";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { db } from "../lib/db";
import { NavbarContextProvider } from "../../components/navbarcontext"
import Dashboard from "../../components/Dashboard";
import MaxWidthWrapper from "../../components/MaxWidthWrapper";

export default async function DashboardPage() {
  const { getUser } = getKindeServerSession();
  const user = await getUser();
  if (!user || !user.id) 
    redirect("/auth-callback?orgin=dashboard");
    const dbUser = await db.user.findFirst({
    where: { id : user.id }
    })
  if(!dbUser){
    redirect("/auth-callback?orgin=dashboard");

  }
  return <Dashboard />;

 
}
