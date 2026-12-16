import {validateUserToken} from '../utils/token.js'

export function authenticationMiddleware(req, res, next) {
  const authHeader = req.header["authorization"];
  if (!authHeader) return next();

  if (!authHeader.startsWith("Beared"))
    return res.status(400).json({ error: `invalid authorization key` });

  const [_, token] = authHeader.split(' ');

  const payload = validateUserToken(token);

  req.user = payload;

  next();
}
