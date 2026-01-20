import jwt from "jsonwebtoken";

export default (req, res, next) => {
  const token = req.cookies.token;
  if (!token) throw new Error("Unauthorized");

  req.user = jwt.verify(token, process.env.JWT_SECRET);
  next();
};
