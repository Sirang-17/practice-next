import jwt from "jsonwebtoken";
const SECRET = "mysecret";

export function createToken(user) {
  return jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: "1d" });
}

export function verifyToken(token) {
  try { return jwt.verify(token, SECRET); } 
  catch { return null; }
}

export function isAdmin(token) {
  const data = verifyToken(token);
  return data?.role === "admin";
}