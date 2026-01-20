import asyncHandler from "../utils/asyncHandler.js";
import {
  createNotification,
  getNotifications,
  markAsRead
} from "./notification.service.js";

export const create = asyncHandler(async (req, res) => {
  const data = await createNotification({
    ...req.body,
    userId: req.user.id
  });
  res.status(201).json(data);
});

export const getAll = asyncHandler(async (req, res) => {
  const data = await getNotifications(req.user.id);
  res.json(data);
});

export const read = asyncHandler(async (req, res) => {
  const data = await markAsRead(req.params.id);
  res.json(data);
});
