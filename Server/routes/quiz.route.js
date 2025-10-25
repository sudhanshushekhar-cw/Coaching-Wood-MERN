import express from 'express'
import { createQuize } from '../controllers/quize.controller.js';
import { isAuthenticated } from '../middleware/isAuthenticated.js';
const router = express.Router();

router.route('/').post(isAuthenticated, createQuize);

export default router;