# InstituteFind

A comprehensive database of institutions across Africa with AI-powered search capabilities.

## Features

- **Comprehensive Database**: Store and manage contact information for various institutions across Africa.
- **AI-Powered Search**: Find institutions using natural language queries with semantic search.
- **RESTful API**: Built with FastAPI for easy integration with any frontend.
- **Scalable**: Designed to handle large datasets efficiently.
- **Modern Tech Stack**: Built with Python, FastAPI, SQLAlchemy, and TypeScript.

## Project Structure

```
instituteFind/
├── backend/                     # Backend server
│   ├── src/                    # Source code
│   │   ├── config/             # Configuration files
│   │   ├── controllers/        # Request handlers
│   │   ├── models/             # Database models
│   │   ├── routes/             # API routes
│   │   └── services/           # Business logic
│   ├── scripts/                # Database scripts
│   │   ├── import_africa_contacts.py  # Import contacts from data sources
│   │   └── seed.ts             # Database seeding script
│   └── database.sqlite         # SQLite database file
├── frontend/                   # Frontend application
│   ├── public/                 # Static files
│   └── src/                    # Source code
│       ├── api/                # API clients
│       ├── components/         # Reusable components
│       ├── pages/              # Page components
│       └── App.tsx             # Main application component
├── cleanup.sh                  # Project cleanup script
└── README.md                   # This file
```

## Scripts Documentation

### `backend/scripts/import_africa_contacts.py`

Imports contacts from various African countries into the SQLite database.

**Usage:**
```bash
cd backend
python -m scripts.import_africa_contacts
```

**Features:**
- Handles data transformation and validation
- Checks for duplicates before importing
- Provides detailed logging to `contact_import.log`

### `backend/scripts/seed.ts`

Seeds the database with initial data. This script is typically used during development.

**Usage:**
```bash
cd backend
npx ts-node scripts/seed.ts
```

### `cleanup.sh`

Cleans up temporary files, cache, and build artifacts.

**Usage:**
```bash
# Basic cleanup
./cleanup.sh

# Deep clean (including node_modules)
./cleanup.sh --deep
```

## Prerequisites

- Python 3.8+
- PostgreSQL (or SQLite for development)
- Node.js 14+
- npm or yarn
- OpenAI API key (for AI search functionality)

## Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd InstituteFind/backend
   ```

2. **Create and activate a virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**
   Create a `.env` file in the `backend` directory with the following content:
   ```
   DATABASE_URL=postgresql://username:password@localhost:5432/institutefind
   SECRET_KEY=your-secret-key
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   OPENAI_API_KEY=your-openai-api-key
   ```

5. **Initialize the database**
   ```bash
   python init_db.py
   ```

6. **Run the development server**
   ```bash
   uvicorn app.main:app --reload
   ```

The API will be available at `http://localhost:8000` and the interactive documentation at `http://localhost:8000/docs`.

## Frontend Setup (Coming Soon)

The frontend will be built with React and TypeScript. Stay tuned for updates!

## API Endpoints

### Contacts

- `GET /api/contacts/` - List all contacts
- `POST /api/contacts/` - Create a new contact
- `GET /api/contacts/{contact_id}` - Get a specific contact
- `PUT /api/contacts/{contact_id}` - Update a contact
- `DELETE /api/contacts/{contact_id}` - Delete a contact

### AI Search

- `GET /api/ai/search?query=your+query` - Search contacts using AI
- `GET /api/ai/suggest?query=your+query` - Get search suggestions

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
