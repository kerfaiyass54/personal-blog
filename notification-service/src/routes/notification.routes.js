import { Router } from 'express';
import {
  createNotification,
  deleteNotification,
  listNotifications,
  markAllAsRead,
  markAsRead
} from '../controllers/notification.controller.js';

const router = Router();

router.route('/')
  .post(createNotification)
  .get(listNotifications);

router.patch('/read-all', markAllAsRead);
router.patch('/:id/read', markAsRead);
router.delete('/:id', deleteNotification);

export default router;
