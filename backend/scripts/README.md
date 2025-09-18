# Contact Import Scripts

This directory contains scripts for importing contact data into the SQLite database.

## Files

- `africa_contacts_data.py` - Contains the contact data for various African countries
- `import_africa_contacts.py` - Main script to import contacts into the database
- `import_contacts.py` - Original import script (deprecated, use `import_africa_contacts.py` instead)
- `process_africa_contacts.py` - Initial processing script (deprecated, use `import_africa_contacts.py` instead)

## Prerequisites

- Python 3.7+
- SQLite3

## How to Run

1. Navigate to the `backend` directory:
   ```bash
   cd /path/to/backend
   ```

2. Run the import script:
   ```bash
   python -m scripts.import_africa_contacts
   ```

## Logging

The script logs detailed information to both the console and a log file:
- Console output shows progress and summary
- Detailed logs are saved to `contact_import.log` in the same directory as the script

## Adding More Contacts

To add more contacts, edit the `africa_contacts_data.py` file and add new entries to the `AFRICA_CONTACTS` list following the same format.

## Database Schema

The contacts table has the following structure:

```sql
CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT,
    city TEXT,
    country TEXT,
    phone_number TEXT,
    email_address TEXT,
    website TEXT,
    physical_address TEXT,
    notes TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(name, city, country)  -- Prevents duplicate entries
);
```

## Notes

- The script automatically skips duplicate entries based on the combination of name, city, and country.
- All timestamps are stored in UTC.
- The script is idempotent - it can be run multiple times without creating duplicate entries.
