import { Request, Response } from 'express';
import aiService from '../services/ai.service';

export const searchContacts = async (req: Request, res: Response) => {
  try {
    const { query, limit } = req.query;
    
    if (!query || typeof query !== 'string') {
      return res.status(400).json({ error: 'Search query is required' });
    }
    
    const searchLimit = limit ? parseInt(limit as string, 10) : 10;
    const results = await aiService.semanticSearch(query, searchLimit);
    
    res.json(results);
  } catch (error) {
    console.error('Error in semantic search:', error);
    res.status(500).json({ error: 'Failed to perform semantic search' });
  }
};

export const getSearchSuggestions = async (req: Request, res: Response) => {
  try {
    const { query } = req.query;
    
    if (!query || typeof query !== 'string') {
      return res.status(400).json({ error: 'Search query is required' });
    }
    
    const suggestions = await aiService.generateSearchSuggestions(query);
    res.json(suggestions);
  } catch (error) {
    console.error('Error generating search suggestions:', error);
    res.status(500).json({ error: 'Failed to generate search suggestions' });
  }
};
