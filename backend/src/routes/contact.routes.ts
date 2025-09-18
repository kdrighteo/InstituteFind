import { Router } from 'express';
import * as contactController from '../controllers/contact.controller';

const router = Router();

// Get all contacts
router.get('/', contactController.getContacts);

// Get a single contact by ID
router.get('/:id', contactController.getContactById);

// Create a new contact
router.post('/', contactController.createContact);

// Update a contact
router.put('/:id', contactController.updateContact);

// Delete a contact
router.delete('/:id', contactController.deleteContact);

export default router;
