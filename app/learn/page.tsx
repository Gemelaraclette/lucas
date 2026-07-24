import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function LearnPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: course } = await supabase
    .from("courses")
    .select("id")
    .order("order_index", { ascending: true })
    .limit(1)
    .single();

  if (!course) {
    redirect("/login");
  }

  redirect(`/learn/${course.id}`);
}
