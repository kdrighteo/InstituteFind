import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sequelize } from './config/database';
import contactRoutes from './routes/contact.routes';
import aiRoutes from './routes/ai.routes';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', 'http://localhost:5174'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

// Handle preflight requests
app.options('*', cors());
app.use(express.json());

// Routes
app.use('/api/contacts', contactRoutes);
app.use('/api/ai', aiRoutes);

// Health check endpoint
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Welcome to InstituteFind API' });
});

// Error handling middleware
app.use((err: any, req: Request, res: Response, next: Function) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Sync database and start server
const startServer = async () => {
  try {
    // Sync all models with the database
    // Only force sync if explicitly set in environment variables
    const forceSync = process.env.FORCE_SYNC === 'true';
    await sequelize.sync({ force: forceSync });
    console.log('Database synced successfully.');
    
    // Check if we need to import sample data
    if (forceSync || process.env.IMPORT_SAMPLE_DATA === 'true') {
      const contactCount = await sequelize.models.Contact.count();
      if (contactCount === 0) {
        console.log('Importing sample contacts...');
        try {
          // Add a sample contact directly
          await sequelize.models.Contact.create({
            name: 'Sample Company',
            email: 'contact@sample.com',
            phoneNumber: '+1234567890',
            category: 'Sample',
            city: 'Sample City',
            country: 'Sample Country',
            website: 'https://sample.com',
            physicalAddress: '123 Sample St, Sample City',
            notes: 'This is a sample contact',
            createdAt: new Date(),
            updatedAt: new Date()
          });
          console.log('Added sample contact');
        } catch (error) {
          console.error('Error adding sample contact:', error);
        }
      }
    }
    
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Unable to start the server:', error);
    process.exit(1);
  }
};

startServer();
