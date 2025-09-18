# InstituteFind Backend

A TypeScript/Express backend for the InstituteFind application, providing RESTful API endpoints for managing contacts of institutions across Africa with AI-powered search capabilities.

## Features

- RESTful API for managing contacts
- AI-powered semantic search using OpenAI embeddings
- Search suggestions
- PostgreSQL database with Sequelize ORM
- TypeScript support
- Environment-based configuration

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- PostgreSQL (v12 or higher)
- OpenAI API key

## Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/institute-find.git
   cd institute-find/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Update the `.env` file with your database credentials and OpenAI API key.

4. **Database setup**
   - Create a PostgreSQL database named `institutefind` (or the name you specified in `.env`)
   - Run migrations:
     ```bash
     npm run migrate
     ```

## Running the Application

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

## API Endpoints

### Contacts
- `GET /api/contacts` - Get all contacts (with optional query parameters for filtering)
- `GET /api/contacts/:id` - Get a single contact by ID
- `POST /api/contacts` - Create a new contact
- `PUT /api/contacts/:id` - Update a contact
- `DELETE /api/contacts/:id` - Delete a contact

### AI Search
- `GET /api/ai/search?query=search+term` - Perform semantic search
- `GET /api/ai/suggest?query=search+term` - Get search suggestions

## Testing

```bash
npm test
```

## Environment Variables

- `DB_USERNAME` - Database username
- `DB_PASSWORD` - Database password
- `DB_NAME` - Database name
- `DB_HOST` - Database host
- `DB_PORT` - Database port
- `PORT` - Server port (default: 8000)
- `NODE_ENV` - Environment (development, production, test)
- `OPENAI_API_KEY` - OpenAI API key for AI features

## License

MIT
