import { supabase } from "@/lib/supabaseClient";

// Check if a user exists by email
export const checkUserExists = async (email: string) => {
  const { data, error } = await supabase
    .from("members")
    .select("id")
    .eq("email", email)
    .single();

  if (error && error.code !== "PGRST116") {
    throw new Error(error.message);
  }

  return data; // null if not found
};

// Register a new member
export const registerMember = async (formData: any) => {
  const { data, error } = await supabase
    .from("members")
    .insert([formData]);

  if (error) throw new Error(error.message);

  return data;
};
