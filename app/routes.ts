import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
	index("routes/home.tsx"),
	route("preview", "routes/preview.tsx"),
	route("linkedin-preview", "routes/linkedin-preview.tsx"),
	route("instagram-preview", "routes/instagram-preview.tsx"),
	route("instagram-profile", "routes/instagram-profile.tsx"),
	route("x-preview", "routes/x-preview.tsx"),
] satisfies RouteConfig;
