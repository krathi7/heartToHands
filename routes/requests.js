import express from 'express';
import {
  createRequest,
  getAllRequests,
  updateRequestStatus
} from '../controllers/requestsController.js';

const router = express.Router();

// POST /requests — Create a new request
router.post('/', createRequest);

// GET /requests — Get all requests
router.get('/', getAllRequests);

// PUT /requests/:id — Update request status
router.put('/:id', updateRequestStatus);

export default router;