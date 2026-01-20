import Notification from "./notification.model.js";
import { emitNotification } from "../config/socket.js";

export const createNotification = async (data) => {
  const notification = await Notification.create(data);
  emitNotification(data.userId, notification);
  return notification;
};

export const getNotifications = (userId) =>
  Notification.find({ userId }).sort({ createdAt: -1 });

export const markAsRead = (id) =>
  Notification.findByIdAndUpdate(id, { isRead: true }, { new: true });
