import { Router } from 'express';
import * as aiController from '../controllers/ai.controller';

const router = Router();

// Semantic search for contacts
router.get('/search', aiController.searchContacts);

// Get search suggestions
router.get('/suggest', aiController.getSearchSuggestions);

export default router;
