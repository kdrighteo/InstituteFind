import { Op } from 'sequelize';
import { Contact } from '../models/contact.model';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

class AIService {
  private embeddingCache: Map<string, number[]> = new Map();

  async getEmbedding(text: string): Promise<number[]> {
    if (this.embeddingCache.has(text)) {
      return this.embeddingCache.get(text)!;
    }

    try {
      const response = await openai.embeddings.create({
        model: 'text-embedding-ada-002',
        input: text,
      });

      const embedding = response.data[0].embedding;
      this.embeddingCache.set(text, embedding);
      return embedding;
    } catch (error) {
      console.error('Error getting embedding:', error);
      return Array(1536).fill(0); // Return zero vector on error
    }
  }

  private cosineSimilarity(a: number[], b: number[]): number {
    const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0);
    const magnitudeA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
    const magnitudeB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
    
    if (magnitudeA === 0 || magnitudeB === 0) return 0;
    return dotProduct / (magnitudeA * magnitudeB);
  }

  async semanticSearch(query: string, limit: number = 10): Promise<Array<{ contact: any; score: number }>> {
    try {
      const queryEmbedding = await this.getEmbedding(query);
      
      // Get all contacts (consider pagination for production)
      const contacts = await Contact.findAll();
      
      // Calculate similarity scores
      const results = await Promise.all(contacts.map(async (contact) => {
        const contactText = [
          `Name: ${contact.name}`,
          `Category: ${contact.category}`,
          `City: ${contact.city}`,
          `Country: ${contact.country}`,
          `Address: ${contact.physicalAddress || ''}`,
          `Notes: ${contact.notes || ''}`,
        ].join('\n');
        
        const contactEmbedding = await this.getEmbedding(contactText);
        const similarity = this.cosineSimilarity(queryEmbedding, contactEmbedding);
        
        return {
          contact: contact.toJSON(),
          score: similarity,
        };
      }));
      
      // Sort by score (descending) and return top results
      return results
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
    } catch (error) {
      console.error('Error in semantic search:', error);
      throw new Error('Failed to perform semantic search');
    }
  }

  async generateSearchSuggestions(query: string): Promise<string[]> {
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful assistant that generates search suggestions for an African business directory.',
          },
          {
            role: 'user',
            content: `Generate 5 search suggestions similar to: ${query}`,
          },
        ],
        max_tokens: 50,
        n: 1,
        temperature: 0.7,
      });

      const suggestions = response.choices[0].message.content?.split('\n') || [];
      return suggestions
        .map(s => s.replace(/^\d+\.\s*|[-•]\s*/g, '').trim())
        .filter(Boolean)
        .slice(0, 5);
    } catch (error) {
      console.error('Error generating search suggestions:', error);
      return [];
    }
  }
}

export default new AIService();
