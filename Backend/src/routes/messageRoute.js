import express from 'express'
import { isAuthenticated } from '../middlewares/isAuthenticated.js'
import { getUsersForSidebar, getMessages, sendMessages } from '../controllers/messageControllers.js';

const router = express.Router();

router.get('/users', isAuthenticated, getUsersForSidebar);
router.get('/:id', isAuthenticated, getMessages);
router.post('/send/:id', isAuthenticated, sendMessages);


export default router;