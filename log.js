import { createClient } from "@supabase/supabase-js";

// env vars from Netlify dashboard
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

export const handler = async (event) => {
  const ip = event.headers["x-forwarded-for"] || "unknown";
  const ua = event.headers["user-agent"] || "";

  // optional: geolocation from Netlify
  const country = event.headers["x-nf-geo-country"] || "";
  const city = event.headers["x-nf-geo-city"] || "";

  await supabase.from("ip_logs").insert({
    ip: ip,
    user_agent: ua,
    country: country,
    city: city
  });

  return {
    statusCode: 200,
    body: "Logged"
  };
};
