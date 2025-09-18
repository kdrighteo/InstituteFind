import json
from pathlib import Path
from datetime import datetime
import sqlite3

# Database path
DB_PATH = Path(__file__).parent.parent / 'database.sqlite'

# Sample data from the provided list
AFRICA_CONTACTS = [
    {"Name":"Miklin Hotel (Kumasi)", "Category":"Hotel", "City":"Kumasi", "Country":"Ghana", "Phone":"+233 32 220 39121-5 / +233 59 923 7353", "Email":"ksimiklin@gmail.com", "Website":"https://miklinhotels.com/", "Physical Address":"P.O. Box KS11730, Kumasi", "Notes":"Verified source"},
    {"Name":"Golden Bean Hotel", "Category":"Hotel", "City":"Kumasi", "Country":"Ghana", "Phone":"+233557284645 / +23332208600", "Email":"reservations@goldenbeanhotel.com", "Website":"https://goldenbeanhotel.com/", "Physical Address":"19 Harper Road, Nhyiaeso, Kumasi", "Notes":"Verified source"},
    # Add more entries here...
]

def transform_contact(contact):
    """Transform contact data to match database schema."""
    return {
        'name': contact['Name'],
        'category': contact['Category'],
        'city': contact['City'],
        'country': contact['Country'],
        'phone_number': contact.get('Phone', ''),
        'email_address': contact.get('Email', ''),
        'website': contact.get('Website', ''),
        'physical_address': contact.get('Physical Address', ''),
        'notes': contact.get('Notes', ''),
        'created_at': datetime.utcnow().isoformat(),
        'updated_at': datetime.utcnow().isoformat()
    }

def import_contacts(contacts):
    """Import contacts into the SQLite database."""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # Prepare the SQL query
    sql = """
    INSERT OR IGNORE INTO contacts (
        name, category, city, country, phone_number, email_address,
        website, physical_address, notes, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """
    
    # Transform and insert each contact
    count = 0
    for contact in contacts:
        try:
            transformed = transform_contact(contact)
            cursor.execute(sql, (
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
            count += 1
        except sqlite3.IntegrityError as e:
            print(f"Skipping duplicate entry: {contact.get('Name', 'Unknown')}")
        except Exception as e:
            print(f"Error processing contact {contact.get('Name', 'Unknown')}: {str(e)}")
    
    conn.commit()
    conn.close()
    return count

def main():
    print("Starting contact import...")
    total_imported = import_contacts(AFRICA_CONTACTS)
    print(f"Successfully imported {total_imported} contacts.")

if __name__ == "__main__":
    main()
