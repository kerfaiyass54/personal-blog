import mongoose from 'mongoose';
import { Notification } from '../models/notification.model.js';

const isValidId = (id) => mongoose.isValidObjectId(id);

export async function createNotification(req, res) {
  const { recipientId, type, title, message, data, expiresAt } = req.body ?? {};
  if (![recipientId, type, title, message].every(value => typeof value === 'string' && value.trim())) {
    return res.status(400).json({ error: 'recipientId, type, title and message are required strings' });
  }

  const notification = await Notification.create({
    recipientId: recipientId.trim(),
    type: type.trim(),
    title: title.trim(),
    message: message.trim(),
    data: data && typeof data === 'object' && !Array.isArray(data) ? data : {},
    expiresAt: expiresAt ? new Date(expiresAt) : null
  });

  return res.status(201).json(notification);
}

export async function listNotifications(req, res) {
  const { recipientId, unreadOnly } = req.query;
  if (typeof recipientId !== 'string' || !recipientId.trim()) {
    return res.status(400).json({ error: 'recipientId is required' });
  }

  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 20));
  const filter = { recipientId: recipientId.trim() };
  if (unreadOnly === 'true') filter.readAt = null;

  const [items, total, unreadCount] = await Promise.all([
    Notification.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Notification.countDocuments(filter),
    Notification.countDocuments({ recipientId: recipientId.trim(), readAt: null })
  ]);

  return res.json({ items, page, limit, total, unreadCount, pages: Math.ceil(total / limit) });
}

export async function markAsRead(req, res) {
  if (!isValidId(req.params.id)) return res.status(400).json({ error: 'Invalid notification id' });
  const recipientId = req.body?.recipientId;
  if (typeof recipientId !== 'string' || !recipientId.trim()) {
    return res.status(400).json({ error: 'recipientId is required' });
  }

  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, recipientId: recipientId.trim() },
    { $set: { readAt: new Date() } },
    { new: true, runValidators: true }
  );

  if (!notification) return res.status(404).json({ error: 'Notification not found' });
  return res.json(notification);
}

export async function markAllAsRead(req, res) {
  const { recipientId } = req.body ?? {};
  if (typeof recipientId !== 'string' || !recipientId.trim()) {
    return res.status(400).json({ error: 'recipientId is required' });
  }

  const result = await Notification.updateMany(
    { recipientId: recipientId.trim(), readAt: null },
    { $set: { readAt: new Date() } }
  );
  return res.json({ modifiedCount: result.modifiedCount });
}

export async function deleteNotification(req, res) {
  if (!isValidId(req.params.id)) return res.status(400).json({ error: 'Invalid notification id' });

  const notification = await Notification.findOneAndDelete({
    _id: req.params.id,
    recipientId: req.query.recipientId
  });
  if (!notification) return res.status(404).json({ error: 'Notification not found' });
  return res.status(204).end();
}
