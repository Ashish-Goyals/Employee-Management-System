import express from 'express';
import { protect, allowRoles } from '../middleware/auth.js';

const router = express.Router();

// Admin only
router.get('/admin', protect, allowRoles('admin'), (req, res) => {
  res.json({ message: 'Admin dashboard data', user: req.user });
});

// Admin + Manager
router.get('/manager', protect, allowRoles('admin', 'manager'), (req, res) => {
  res.json({ message: 'Manager dashboard data', user: req.user });
});

// All roles
router.get('/employee', protect, allowRoles('admin', 'manager', 'employee'), (req, res) => {
  res.json({ message: 'Employee dashboard data', user: req.user });
});

export default router;
