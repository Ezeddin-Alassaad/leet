import { createClient } from "@supabase/supabase-js";

/**
 * عميل Supabase Admin (Service Role).
 * ⚠️ لا تستخدمه إلا داخل Server Actions / Route Handlers.
 * لا يُستورد أبداً في مكونات العميل.
 */
export function createAdminClient() {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceRoleKey) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY is not set");
  }

  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    serviceRoleKey,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}