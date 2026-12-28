import { createFileRoute } from "@tanstack/react-router";
import { PROXIES, proxyAiRequest } from "@/lib/ai-proxy.server";

// /api/dolphin and /api/dolphin/* : server proxy that keeps the provider key off the device.
export const Route = createFileRoute("/api/dolphin/$")({
  server: {
    handlers: {
      GET: ({ request, params }) => proxyAiRequest(request, PROXIES.dolphin, params._splat),
      POST: ({ request, params }) => proxyAiRequest(request, PROXIES.dolphin, params._splat),
    },
  },
});
