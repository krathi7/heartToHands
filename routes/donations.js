import express from 'express';
import {
  getFilteredDonations,
  addDonation,
  getActiveDonations,
  getPendingDonations,
  getAvailableDonations  // ✅ NEW
} from '../controllers/donationsController.js';

const router = express.Router();

// ✅ Route to filter donations
router.get('/filter', getFilteredDonations);

// ✅ Route to create a new donation
router.post('/', addDonation);

// ✅ Route to get active donations by donor
router.get('/active', getActiveDonations);

// ✅ Route to get pending donations by donor
router.get('/pending', getPendingDonations);

// ✅ NEW: Route to get all available donations (for receiver)
router.get('/available', getAvailableDonations);

export default router;
