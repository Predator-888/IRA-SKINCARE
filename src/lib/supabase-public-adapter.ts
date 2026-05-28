import { createClient } from "@supabase/supabase-js";
import { Adapter, AdapterUser, AdapterSession, VerificationToken } from "next-auth/adapters";

type AdapterMethodParam<K extends keyof Adapter> = Parameters<Required<Adapter>[K]>[0];

export function isDate(value: unknown): value is Date {
  return (
    value instanceof Date ||
    (typeof value === "string" &&
      !isNaN(Date.parse(value)) &&
      new Date(value).toISOString() === value)
  );
}

export function format<T>(obj: T): T {
  if (!obj) return obj;
  const newObj = { ...obj } as Record<string, unknown>;
  for (const [key, value] of Object.entries(newObj)) {
    if (value === null) {
      delete newObj[key];
    }
    if (isDate(value)) {
      newObj[key] = new Date(value);
    }
  }
  return newObj as T;
}

export function SupabasePublicAdapter(options: {
  url: string;
  secret: string;
}): Adapter {
  const { url, secret } = options;
  const supabase = createClient(url, secret, {
    db: { schema: "public" }, // Target 'public' instead of hardcoded 'next_auth'
    global: { headers: { "X-Client-Info": "@auth/supabase-adapter" } },
    auth: { persistSession: false },
  });

  return {
    async createUser(user: AdapterMethodParam<"createUser">) {
      const { data, error } = await supabase
        .from("users")
        .insert({
          ...user,
          emailVerified: user.emailVerified?.toISOString(),
        })
        .select()
        .single();
      if (error) throw error;
      return format(data);
    },
    async getUser(id: AdapterMethodParam<"getUser">) {
      const { data, error } = await supabase
        .from("users")
        .select()
        .eq("id", id)
        .maybeSingle();
      if (error) throw error;
      if (!data) return null;
      return format(data);
    },
    async getUserByEmail(email: AdapterMethodParam<"getUserByEmail">) {
      const { data, error } = await supabase
        .from("users")
        .select()
        .eq("email", email)
        .maybeSingle();
      if (error) throw error;
      if (!data) return null;
      return format(data);
    },
    async getUserByAccount({ providerAccountId, provider }: AdapterMethodParam<"getUserByAccount">) {
      const { data, error } = await supabase
        .from("accounts")
        .select("users (*)")
        .match({ provider, providerAccountId })
        .maybeSingle();
      if (error) throw error;
      if (!data || !data.users) return null;
      return format(data.users as unknown as AdapterUser);
    },
    async updateUser(user: AdapterMethodParam<"updateUser">) {
      const { data, error } = await supabase
        .from("users")
        .update({
          ...user,
          emailVerified: user.emailVerified?.toISOString(),
        })
        .eq("id", user.id)
        .select()
        .single();
      if (error) throw error;
      return format(data);
    },
    async deleteUser(userId: AdapterMethodParam<"deleteUser">) {
      const { error } = await supabase.from("users").delete().eq("id", userId);
      if (error) throw error;
    },
    async linkAccount(account: AdapterMethodParam<"linkAccount">) {
      const { error } = await supabase.from("accounts").insert(account);
      if (error) throw error;
    },
    async unlinkAccount({ providerAccountId, provider }: AdapterMethodParam<"unlinkAccount">) {
      const { error } = await supabase
        .from("accounts")
        .delete()
        .match({ provider, providerAccountId });
      if (error) throw error;
    },
    async createSession({ sessionToken, userId, expires }: AdapterMethodParam<"createSession">) {
      const { data, error } = await supabase
        .from("sessions")
        .insert({ sessionToken, userId, expires: expires.toISOString() })
        .select()
        .single();
      if (error) throw error;
      return format(data);
    },
    async getSessionAndUser(sessionToken: AdapterMethodParam<"getSessionAndUser">) {
      const { data, error } = await supabase
        .from("sessions")
        .select("*, users(*)")
        .eq("sessionToken", sessionToken)
        .maybeSingle();
      if (error) throw error;
      if (!data) return null;
      const { users: user, ...session } = data as { users: AdapterUser } & AdapterSession;
      return {
        user: format(user),
        session: format(session),
      };
    },
    async updateSession(session: AdapterMethodParam<"updateSession">) {
      const { data, error } = await supabase
        .from("sessions")
        .update({
          ...session,
          expires: session.expires?.toISOString(),
        })
        .eq("sessionToken", session.sessionToken)
        .select()
        .single();
      if (error) throw error;
      return format(data);
    },
    async deleteSession(sessionToken: AdapterMethodParam<"deleteSession">) {
      const { error } = await supabase
        .from("sessions")
        .delete()
        .eq("sessionToken", sessionToken);
      if (error) throw error;
    },
    async createVerificationToken(token: AdapterMethodParam<"createVerificationToken">) {
      const { data, error } = await supabase
        .from("verification_tokens")
        .insert({
          ...token,
          expires: token.expires.toISOString(),
        })
        .select()
        .single();
      if (error) throw error;
      const verificationToken = { ...(data as Record<string, unknown>) };
      delete verificationToken.id;
      return format(verificationToken as unknown as VerificationToken);
    },
    async useVerificationToken({ identifier, token }: AdapterMethodParam<"useVerificationToken">) {
      const { data, error } = await supabase
        .from("verification_tokens")
        .delete()
        .match({ identifier, token })
        .select()
        .maybeSingle();
      if (error) throw error;
      if (!data) return null;
      const verificationToken = { ...(data as Record<string, unknown>) };
      delete verificationToken.id;
      return format(verificationToken as unknown as VerificationToken);
    },
  };
}
