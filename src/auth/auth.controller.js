import { registerUser, loginUser } from "./auth.service.js";
import asyncHandler from "../utils/asyncHandler.js";
import cookieOptions from "../utils/cookieOptions.js";

export const register = asyncHandler(async (req, res) => {
  const user = await registerUser(req.body);
  res.status(201).json(user);
});

export const login = asyncHandler(async (req, res) => {
  const { user, token } = await loginUser(
    req.body.email,
    req.body.password
  );

  res.cookie("token", token, cookieOptions);
  res.json(user);
});

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("token", cookieOptions);
  res.json({ message: "Logged out" });
});
