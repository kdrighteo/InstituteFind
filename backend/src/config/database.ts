import { Sequelize } from 'sequelize-typescript';
import path from 'path';
import dotenv from 'dotenv';
import { Contact } from '../models/contact.model';

dotenv.config();

const isTest = process.env.NODE_ENV === 'test';
const isProduction = process.env.NODE_ENV === 'production';

// For SQLite
const DB_PATH = path.resolve(__dirname, '../../database/database.sqlite');

// Ensure the database directory exists
const DB_DIR = path.dirname(DB_PATH);
import fs from 'fs';
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
  console.log(`Created database directory at: ${DB_DIR}`);
}

const sequelize = new Sequelize({
  database: 'institutefind',
  dialect: 'sqlite',
  storage: DB_PATH,
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  models: [Contact],
  define: {
    timestamps: true,
    underscored: true,
  },
  // SQLite specific options
  dialectOptions: {
    // For development and testing, enable foreign key constraints
    ...(!isProduction && {
      // SQLite doesn't support setting timezone
    }),
  },
  // Only force sync in development
  sync: {
    force: process.env.NODE_ENV === 'development' && !isTest,
  },
});

// Test the database connection
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('SQLite connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to SQLite database:', error);
  }
};

testConnection();

export { sequelize };
export default sequelize;
