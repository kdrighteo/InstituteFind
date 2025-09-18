import { sequelize } from '../src/config/database';
import { QueryTypes, Op } from 'sequelize';
import { Contact } from '../src/models/contact.model';

interface ContactData {
  Name: string;
  Category: string;
  City: string;
  Country: string;
  Phone: string;
  Email: string;
  Website: string;
  'Physical Address': string;
  Notes: string;
}

const contactsData: ContactData[] = [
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
];

async function importContacts() {
  try {
    // Test the database connection
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');

    // Force sync to create the table if it doesn't exist
    console.log('Synchronizing database...');
    await sequelize.sync({ force: true });
    console.log('Database synchronized successfully.');

    let importedCount = 0;
    let skippedCount = 0;

    // Process each contact
    for (const contact of contactsData) {
      try {
        // Check if contact already exists
        const existingContact = await Contact.findOne({
          where: { name: contact.Name }
        });

        if (existingContact) {
          console.log(`Skipping existing contact: ${contact.Name}`);
          skippedCount++;
          continue;
        }

        // Create new contact using create method with type assertion
        await Contact.create({
          name: contact.Name,
          category: contact.Category,
          city: contact.City,
          country: contact.Country,
          phoneNumber: contact.Phone,
          emailAddress: contact.Email || undefined,
          website: contact.Website || undefined,
          physicalAddress: contact['Physical Address'] || undefined,
          notes: contact.Notes || undefined,
          searchVector: undefined,
          createdAt: new Date(),
          updatedAt: new Date()
        } as any);

        console.log(`Imported: ${contact.Name}`);
        importedCount++;
      } catch (error) {
        console.error(`Error importing contact ${contact.Name}:`, error);
      }
    }

    console.log(`\nImport completed!`);
    console.log(`Successfully imported: ${importedCount} contacts`);
    console.log(`Skipped (already exists): ${skippedCount} contacts`);
    console.log(`Total processed: ${importedCount + skippedCount} of ${contactsData.length}`);

  } catch (error) {
    console.error('Error during import:', error);
  } finally {
    // Close the database connection
    await sequelize.close();
    process.exit(0);
  }
}

// Run the import
importContacts();
