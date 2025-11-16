// routes/items.js
import express from 'express';
import { addItem } from '../controllers/itemsController.js';

const router = express.Router();

router.post('/', addItem); // POST /items

export default router;
