import { supabase } from "@/lib/supabaseClient";

type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

interface Member {
  email: string;
  first_name: string;
  last_name: string;
  // Add other member fields as needed
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: Json | undefined; // For any additional dynamic fields
}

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
export const registerMember = async (formData: Member) => {
  const { data, error } = await supabase
    .from("members")
    .insert([formData]);

  if (error) throw new Error(error.message);

  return data;
};
