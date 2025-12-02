import jwt from "jsonwebtoken";

export const generateToken = (userId, res) => {
  const secret = process.env.JWT_SECRET; // ✅ read it fresh at runtime
  console.log("JWT_SECRET:", secret); // 🔍 log to confirm it's not undefined

  const token = jwt.sign({ userId }, secret, { expiresIn: "7d" });
  console.log("Generated Token:", token); // 🔍 log token for debugging

  res.cookie("jwt", token, {
    httpOnly: true,
    secure: false,
    sameSite: process.env.NODE_ENV!="development",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return token;
};
