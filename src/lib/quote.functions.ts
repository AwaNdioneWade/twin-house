import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { quoteSchema } from "./quote-schema";
import type { Database } from "@/integrations/supabase/types";
export const submitQuote = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => quoteSchema.parse(input))
  .handler(async ({ data }) => {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) throw new Error("La réception des demandes est momentanément indisponible.");
    const client = createClient<Database>(url, key, {
      auth: { persistSession: false },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (key.startsWith("sb_")) headers.delete("Authorization");
          headers.set("apikey", key);
          return fetch(input, { ...init, headers });
        },
      },
    });
    const { error } = await client
      .from("quote_requests")
      .insert({ ...data, budget: data.budget || null });
    if (error) {
      console.error("Quote insert failed", error.message);
      throw new Error("Votre demande n'a pas pu être enregistrée. Merci de réessayer.");
    }
    return { success: true };
  });
