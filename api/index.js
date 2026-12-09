import app from "../server/src/app.js";

export default function handler(req, res) {
  const requestUrl = new URL(req.url || "/", "https://productscope.vercel.app");
  const route = requestUrl.searchParams.get("route");
  if (!route) {
    res.statusCode = 404;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "API route not found." }));
    return;
  }

  requestUrl.searchParams.delete("route");
  req.url = `/api/${route}${requestUrl.search}`;
  return app(req, res);
}
