import express from 'express';
import { addKhalti, verifyTransaction } from '../controller/khaltiController.js';

const router = express.Router();

// Route to initiate payment
router.post('/initiate', addKhalti);

// Route to verify payment
router.post('/verify', verifyTransaction);

export default router; // ✅ Must use default export since you're importing it as default
