#!/usr/bin/env python3
"""
Africa Contacts Import Script

This script imports contacts from various African countries into the SQLite database.
It handles data transformation, duplicate checking, and provides detailed logging.
"""

import sqlite3
import logging
from datetime import datetime
from pathlib import Path
from scripts.africa_contacts_data import AFRICA_CONTACTS

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.StreamHandler(),
        logging.FileHandler('contact_import.log')
    ]
)
logger = logging.getLogger(__name__)

# Database path
DB_PATH = Path(__file__).parent.parent / 'database.sqlite'

class ContactImporter:
    def __init__(self, db_path):
        self.db_path = db_path
        self.conn = None
        self.cursor = None

    def connect(self):
        """Establish database connection."""
        try:
            self.conn = sqlite3.connect(self.db_path)
            self.cursor = self.conn.cursor()
            # Enable foreign key constraints
            self.cursor.execute("PRAGMA foreign_keys = ON")
            logger.info("Successfully connected to the database.")
            return True
        except sqlite3.Error as e:
            logger.error(f"Database connection error: {e}")
            return False

    def close(self):
        """Close database connection."""
        if self.conn:
            self.conn.close()
            logger.info("Database connection closed.")

    def setup_database(self):
        """Ensure the contacts table exists with the correct schema."""
        try:
            self.cursor.execute("""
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
                UNIQUE(name, city, country)  -- Prevent duplicate entries
            )
            """)
            self.conn.commit()
            logger.info("Database table verified/created successfully.")
            return True
        except sqlite3.Error as e:
            logger.error(f"Error setting up database: {e}")
            return False

    def transform_contact(self, contact):
        """Transform contact data to match database schema."""
        return {
            'name': contact.get('Name', '').strip(),
            'category': contact.get('Category', '').strip(),
            'city': contact.get('City', '').strip(),
            'country': contact.get('Country', '').strip(),
            'phone_number': contact.get('Phone', '').strip(),
            'email_address': contact.get('Email', '').strip().lower(),
            'website': contact.get('Website', '').strip(),
            'physical_address': contact.get('Physical Address', '').strip(),
            'notes': contact.get('Notes', '').strip(),
            'created_at': datetime.utcnow().isoformat(),
            'updated_at': datetime.utcnow().isoformat()
        }

    def import_contact(self, contact):
        """Import a single contact into the database."""
        sql = """
        INSERT OR IGNORE INTO contacts (
            name, category, city, country, phone_number, email_address,
            website, physical_address, notes, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """
        try:
            transformed = self.transform_contact(contact)
            self.cursor.execute(sql, (
                transformed['name'],
                transformed['category'],
                transformed['city'],
                transformed['country'],
                transformed['phone_number'],
                transformed['email_address'],
                transformed['website'],
                transformed['physical_address'],
                transformed['notes'],
                transformed['created_at'],
                transformed['updated_at']
            ))
            if self.cursor.rowcount > 0:
                logger.info(f"Imported: {transformed['name']}, {transformed['city']}, {transformed['country']}")
                return True, "Imported successfully"
            else:
                logger.debug(f"Skipped (duplicate): {transformed['name']}, {transformed['city']}")
                return False, "Duplicate entry"
        except sqlite3.IntegrityError as e:
            logger.warning(f"Integrity error for {contact.get('Name', 'Unknown')}: {e}")
            return False, f"Integrity error: {e}"
        except Exception as e:
            logger.error(f"Error processing {contact.get('Name', 'Unknown')}: {e}")
            return False, str(e)

def main():
    """Main function to run the import process."""
    logger.info("Starting Africa contacts import process...")
    
    importer = ContactImporter(DB_PATH)
    
    if not importer.connect():
        logger.error("Failed to connect to database. Exiting.")
        return
    
    if not importer.setup_database():
        logger.error("Failed to set up database. Exiting.")
        importer.close()
        return
    
    logger.info(f"Found {len(AFRICA_CONTACTS)} contacts to process.")
    
    # Process contacts
    imported = 0
    skipped = 0
    errors = 0
    
    for contact in AFRICA_CONTACTS:
        success, _ = importer.import_contact(contact)
        if success:
            imported += 1
        else:
            skipped += 1
    
    # Commit any remaining transactions
    importer.conn.commit()
    
    # Print summary
    logger.info("\n=== Import Summary ===")
    logger.info(f"Total processed: {len(AFRICA_CONTACTS)}")
    logger.info(f"Successfully imported: {imported}")
    logger.info(f"Skipped (duplicates): {skipped}")
    logger.info(f"Errors: {errors}")
    
    # Close the database connection
    importer.close()
    
    logger.info("Import process completed.")

if __name__ == "__main__":
    main()
