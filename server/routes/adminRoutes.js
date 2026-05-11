import express from 'express';
import {
  deleteContact,
  getContacts,
  getNewsletters,
  getQuotes,
  getUsers
} from '../controllers/adminController.js';
import { adminOnly } from '../middleware/adminMiddleware.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect, adminOnly);

router.get('/contacts', getContacts);
router.delete('/contacts/:id', deleteContact);
router.get('/users', getUsers);
router.get('/newsletters', getNewsletters);
router.get('/quotes', getQuotes);

export default router;
