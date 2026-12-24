import { vercelPreset } from "@vercel/react-router/vite";

export default {
  appDirectory: "app",
  prerender: ["/", "/mission", "/kitchen", "/packing", "/delivery", "/results"],
  ssr: true,
  presets: [vercelPreset()],
  routeDiscovery: {
    mode: "lazy",
  },
};
