import jwt from "jsonwebtoken";

export function checktoken(req, res, next) {
  const token = req.headers.token;

  if (!token) {
    return res.status(401).send("No token provided");
  }

  try {
    const user = jwt.verify(token, "erlichexpressserver");    

    req.user = user;
    next();

  } catch (err) {
    return res.status(401).send("Invalid token");
  }
}
