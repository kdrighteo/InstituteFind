import { Request, Response } from 'express';
import { Op } from 'sequelize';
import { Contact } from '../models/contact.model';

export const getContacts = async (req: Request, res: Response) => {
  try {
    const { search, category, city, country, page = '1', limit = '10' } = req.query;
    
    // Convert page and limit to numbers
    const pageNum = parseInt(page as string, 10);
    const limitNum = parseInt(limit as string, 10);
    const offset = (pageNum - 1) * limitNum;
    
    const where: any = {};
    
    if (search && typeof search === 'string') {
      const searchTerm = `%${search}%`;
      where[Op.or] = [
        { name: { [Op.like]: searchTerm } },
        { category: { [Op.like]: searchTerm } },
        { city: { [Op.like]: searchTerm } },
        { country: { [Op.like]: searchTerm } },
        { notes: { [Op.like]: searchTerm } },
      ];
    }
    
    if (category) where.category = { [Op.like]: `%${category}%` };
    if (city) where.city = { [Op.like]: `%${city}%` };
    if (country) where.country = { [Op.like]: `%${country}%` };
    
    // Get total count for pagination
    const total = await Contact.count({ where });
    
    // Get paginated results
    const contacts = await Contact.findAll({ 
      where,
      limit: limitNum,
      offset,
      order: [['name', 'ASC']] // Optional: sort by name
    });
    
    // Calculate total pages
    const totalPages = Math.ceil(total / limitNum);
    
    res.json({
      data: contacts,
      pagination: {
        total,
        totalPages,
        currentPage: pageNum,
        pageSize: limitNum,
        hasNextPage: pageNum < totalPages,
        hasPreviousPage: pageNum > 1
      }
    });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({ error: 'Failed to fetch contacts' });
  }
};

export const getContactById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const contact = await Contact.findByPk(id);
    
    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    
    res.json(contact);
  } catch (error) {
    console.error('Error fetching contact:', error);
    res.status(500).json({ error: 'Failed to fetch contact' });
  }
};

export const createContact = async (req: Request, res: Response) => {
  try {
    const contact = await Contact.create({
      ...req.body,
    });
    
    res.status(201).json(contact);
  } catch (error) {
    console.error('Error creating contact:', error);
    res.status(500).json({ error: 'Failed to create contact' });
  }
};

export const updateContact = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const contact = await Contact.findByPk(id);
    
    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    
    await contact.update(req.body);
    res.json(contact);
  } catch (error) {
    console.error('Error updating contact:', error);
    res.status(500).json({ error: 'Failed to update contact' });
  }
};

export const deleteContact = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await Contact.destroy({
      where: { id },
    });
    
    if (!deleted) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting contact:', error);
    res.status(500).json({ error: 'Failed to delete contact' });
  }
};
