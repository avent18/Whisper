import express from 'express';
import { logIn, logOut, signUp, updateProfile, checkAuth } from '../controllers/authControllers.js';
import { isAuthenticated } from '../middlewares/isAuthenticated.js';


const router = express.Router();

router.post('/signup',signUp)
router.post('/login',logIn)
router.post('/logout',logOut)

router.post('/updateprofile', isAuthenticated, updateProfile);
router.get('/check', isAuthenticated, checkAuth);


export default router;