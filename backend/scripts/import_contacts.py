import sqlite3
import pandas as pd
from datetime import datetime
from pathlib import Path

# Database path
DB_PATH = Path(__file__).parent.parent / 'database' / 'database.sqlite'

# Define the contacts data
contacts_data = [
    {"Name":"Miklin Hotel (Kumasi)", "Category":"Hotel", "City":"Kumasi", "Country":"Ghana", "Phone":"+233 32 220 39121-5 / +233 59 923 7353", "Email":"ksimiklin@gmail.com", "Website":"https://miklinhotels.com/", "Physical Address":"P.O. Box KS11730, Kumasi", "Notes":"Verified source"},
    {"Name":"Golden Bean Hotel", "Category":"Hotel", "City":"Kumasi", "Country":"Ghana", "Phone":"+233557284645 / +23332208600", "Email":"reservations@goldenbeanhotel.com", "Website":"https://goldenbeanhotel.com/", "Physical Address":"19 Harper Road, Nhyiaeso, Kumasi", "Notes":"Verified source"},
    {"Name":"Lancaster Kumasi City", "Category":"Hotel", "City":"Kumasi", "Country":"Ghana", "Phone":"+233 3220 83777 / +233 2443 40220", "Email":"info@lancasterkumasicity.com", "Website":"https://lancasterkumasicity.com/", "Physical Address":"Rain Tree Street, PO BOX KS 5191, Kumasi", "Notes":"Verified source"},
    {"Name":"Yegoala Hotel", "Category":"Hotel / B&B", "City":"Kumasi", "Country":"Ghana", "Phone":"+233 54 443 1555 / +233 20 275 4545", "Email":"info@yegoalahotelgh.com", "Website":"https://yegoalahotelgh.com/", "Physical Address":"Ahodwo Nhyiaeso, Behind Golf Course, Kumasi", "Notes":"Verified source"},
    {"Name":"Ridge Condos Hotel", "Category":"Hotel", "City":"Kumasi", "Country":"Ghana", "Phone":"+233591585979", "Email":"reservations@ridgecondos.com.gh", "Website":"https://ridgecondos.com.gh/", "Physical Address":"No. 2 Lesley Opoku-Ware Drive, Kumasi", "Notes":"Verified source"},
    {"Name":"Royal Lamerta Hotel", "Category":"Hotel", "City":"Kumasi", "Country":"Ghana", "Phone":"+233 054 301 2494 / +233 032 204 1200", "Email":"info@royallamertahotel.com", "Website":"https://royallamertahotel.com/", "Physical Address":"Ahodwo Nhyiaeso, Kumasi", "Notes":"Verified source"},
    {"Name":"Anita Hotel Limited", "Category":"Hotel", "City":"Kumasi", "Country":"Ghana", "Phone":"+233548368388 / +233208800030", "Email":"reservation@anita-hotelgh.com", "Website":"https://anita-hotelgh.com/", "Physical Address":"Off Accra–Kumasi Road, Akyawkrom", "Notes":"Verified source"},
    {"Name":"Okumah Hotel (Kumasi branch)", "Category":"Hotel", "City":"Kumasi", "Country":"Ghana", "Phone":"+233 322395217 / +233 558564969", "Email":"", "Website":"https://okumahhotels.com/kumasi/", "Physical Address":"Kumasi", "Notes":"Source listed"},
    {"Name":"Kempinski Hotel Gold Coast City", "Category":"Hotel", "City":"Accra", "Country":"Ghana", "Phone":"+233 24 243 6000", "Email":"reservations.accra@kempinski.com", "Website":"https://www.kempinski.com/en/hotel-gold-coast-city", "Physical Address":"66 Ministries Gamel Abdul Nasser Avenue, Ridge - Accra", "Notes":"Verified source"},
    {"Name":"Accra Marriott Hotel", "Category":"Hotel", "City":"Accra", "Country":"Ghana", "Phone":"+233 30 273 8000", "Email":"accmcinfo@marriott.com", "Website":"https://www.marriott.com/en-us/hotels/accmc-accra-marriott-hotel/overview/", "Physical Address":"Liberation Road, Airport City, Accra, Ghana", "Notes":"Updated from Marriott official site"},
    {"Name":"KNUST (Kwame Nkrumah University of Science and Technology)", "Category":"University", "City":"Kumasi", "Country":"Ghana", "Phone":"+233-32-24-99897", "Email":"registrar@knust.edu.gh", "Website":"https://www.knust.edu.gh/", "Physical Address":"Private Mail Bag, University Post Office, Kumasi", "Notes":"Verified source"},
    {"Name":"University of Ghana (Legon)", "Category":"University", "City":"Accra (Legon)", "Country":"Ghana", "Phone":"+233 30 221 3820", "Email":"pad@ug.edu.gh", "Website":"https://www.ug.edu.gh/", "Physical Address":"P.O. Box LG 25, Legon, Accra", "Notes":"Verified source"}
]

# Convert to the format expected by the database
def prepare_contacts():
    now = datetime.utcnow().isoformat()
    return [
        {
            "name": contact["Name"],
            "category": contact["Category"],
            "city": contact["City"],
            "country": contact["Country"],
            "phone_number": contact.get("Phone", ""),
            "email_address": contact.get("Email", ""),
            "website": contact.get("Website", ""),
            "physical_address": contact.get("Physical Address", ""),
            "notes": contact.get("Notes", ""),
            "created_at": now,
            "updated_at": now
        }
        for contact in contacts_data
    ]

def create_connection():
    """Create a database connection to the SQLite database."""
    conn = None
    try:
        conn = sqlite3.connect(DB_PATH)
        return conn
    except sqlite3.Error as e:
        print(e)
    return conn

def create_contact(conn, contact):
    """Create a new contact in the contacts table."""
    sql = """
    INSERT INTO contacts(
        name, category, city, country, phone_number, email_address,
        website, physical_address, notes, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """
    cur = conn.cursor()
    try:
        # Check if contact already exists
        cur.execute("SELECT id FROM contacts WHERE name = ?", (contact['name'],))
        if cur.fetchone() is not None:
            print(f"Skipping duplicate contact: {contact['name']}")
            return False
            
        cur.execute(sql, (
            contact.get('name', ''),
            contact.get('category', ''),
            contact.get('city', ''),
            contact.get('country', ''),
            contact.get('phone_number', ''),
            contact.get('email_address', ''),
            contact.get('website', ''),
            contact.get('physical_address', ''),
            contact.get('notes', ''),
            contact.get('created_at', ''),
            contact.get('updated_at', '')
        ))
        conn.commit()
        print(f"Added contact: {contact.get('name', 'Unnamed')}")
        return cur.lastrowid
    except sqlite3.Error as e:
        print(f"Error inserting contact {contact.get('name', 'Unknown')}: {e}")
        return None

def import_contacts(contacts):
    """Import multiple contacts into the database."""
    conn = create_connection()
    if conn is not None:
        success_count = 0
        for contact in contacts:
            if create_contact(conn, contact):
                success_count += 1
        conn.close()
        print(f"\nImport complete! Successfully imported {success_count} out of {len(contacts)} contacts")
    else:
        print("Error: Cannot create database connection")

if __name__ == '__main__':
    print("Starting contact import...")
    contacts = prepare_contacts()
    import_contacts(contacts)
