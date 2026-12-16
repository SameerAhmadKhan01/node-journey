import { validateUserToken } from "../utils/token.js";

export function authenticationMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];
  console.log("1. header received:", Boolean(authHeader));
  if (!authHeader) return next();

  if (!authHeader.startsWith("Bearer "))
    return res.status(400).json({ error: "invalid authorization header" });

  const [, token] = authHeader.split(" ");
  const payload = validateUserToken(token);
  console.log("2. payload:", payload);

  req.user = payload;
  next();
}

export function ensureAuthenticated(req, res, next) {
  console.log("3. req.user:", req.user);

  if (!req.user?.id) {
    return res
      .status(401)
      .json({ error: "you must be logged in to access this resource" });
  }

  next();
}
