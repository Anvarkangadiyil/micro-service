import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretjwtkey_luxe_market_2026";

export const createProxy = (config) => {
  return async (req, res, next) => {
    try {
      const path = req.originalUrl.split("?")[0];
      const queryString = req.originalUrl.includes("?")
        ? req.originalUrl.substring(req.originalUrl.indexOf("?"))
        : "";

      // Find matching service from config
      let targetService = null;
      let matchedRoute = null;

      for (const service of config.services) {
        for (const route of service.routes) {
          if (path.startsWith(route.path)) {
            targetService = service;
            matchedRoute = route;
            break;
          }
        }
        if (targetService) break;
      }

      if (!targetService) {
        return res.status(404).json({
          success: false,
          status: 404,
          message: `Route '${path}' not found on API Gateway`,
        });
      }

      // Check route authentication requirement
      const isPublic =
        matchedRoute.public === true ||
        path.startsWith("/api/v1/auth/login") ||
        path.startsWith("/api/v1/auth/register") ||
        (path.startsWith("/api/v1/products") && req.method === "GET");

      let token = req.cookies?.token;
      const authHeader = req.headers.authorization;
      if (authHeader && authHeader.startsWith("Bearer ")) {
        token = authHeader.substring(7);
      }

      const forwardHeaders = {
        "content-type": req.headers["content-type"] || "application/json",
        "accept": req.headers["accept"] || "application/json",
      };

      if (token) {
        try {
          const decoded = jwt.verify(token, JWT_SECRET);
          forwardHeaders["x-user-id"] = String(decoded.userId);
          forwardHeaders["x-user-email"] = String(decoded.email);
          forwardHeaders["x-user-role"] = String(decoded.role || "customer");
          if (decoded.sessionId) {
            forwardHeaders["x-session-id"] = String(decoded.sessionId);
          }
          forwardHeaders["authorization"] = `Bearer ${token}`;
        } catch (err) {
          if (!isPublic) {
            return res.status(401).json({
              success: false,
              status: 401,
              message: err.name === "TokenExpiredError" ? "Token expired" : "Invalid token",
            });
          }
        }
      } else if (!isPublic) {
        return res.status(401).json({
          success: false,
          status: 401,
          message: "Access denied. Authentication token required.",
        });
      }

      // Pass along original client ip & user agent
      if (req.headers["user-agent"]) {
        forwardHeaders["user-agent"] = req.headers["user-agent"];
      }
      if (req.headers["x-forwarded-for"]) {
        forwardHeaders["x-forwarded-for"] = req.headers["x-forwarded-for"];
      }

      const targetUrl = `${targetService.target}${path}${queryString}`;

      const fetchOptions = {
        method: req.method,
        headers: forwardHeaders,
      };

      if (req.method !== "GET" && req.method !== "HEAD" && req.body && Object.keys(req.body).length > 0) {
        fetchOptions.body = JSON.stringify(req.body);
      }

      const upstreamResponse = await fetch(targetUrl, fetchOptions);

      // Copy response headers (like Set-Cookie)
      const setCookie = upstreamResponse.headers.get("set-cookie");
      if (setCookie) {
        res.setHeader("Set-Cookie", setCookie);
      }

      const contentType = upstreamResponse.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const data = await upstreamResponse.json();
        return res.status(upstreamResponse.status).json(data);
      } else {
        const text = await upstreamResponse.text();
        return res.status(upstreamResponse.status).send(text);
      }
    } catch (error) {
      console.error("API Gateway proxy error:", error);
      return res.status(502).json({
        success: false,
        status: 502,
        message: `API Gateway failed to reach upstream service: ${error.message}`,
      });
    }
  };
};
