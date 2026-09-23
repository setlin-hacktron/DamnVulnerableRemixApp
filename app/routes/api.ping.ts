import type { LoaderFunctionArgs } from "@remix-run/node";
import { execSync } from "child_process";

// QA helper: host reachability probe (intentionally naive).
export async function loader({ request }: LoaderFunctionArgs) {
  const host = new URL(request.url).searchParams.get("host") ?? "127.0.0.1";
  const out = execSync(`ping -c 1 ${host}`).toString();
  return new Response(out, { headers: { "content-type": "text/plain" } });
}
