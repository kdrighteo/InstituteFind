/**
 * Database Seeding Script
 * 
 * This script populates the database with initial data including:
 * - Sample companies from various African countries
 * - Curated list of African institutions
 * - Randomly generated contact information
 * 
 * Usage:
 *   npx ts-node scripts/seed.ts
 * 
 * Environment Variables:
 *   - NODE_ENV: Set to 'development' or 'production'
 *   - DATABASE_URL: Database connection string
 */

import { sequelize } from '../src/config/database';
import { Contact } from '../src/models/contact.model';
import { africanInstitutions } from '../src/scripts/africanInstitutions';
import dotenv from 'dotenv';
import { QueryTypes, Model } from 'sequelize';
import logger from '../src/utils/logger';

// Define the type for contact creation attributes
type ContactAttributes = {
  name: string;
  category: string;
  city?: string | null;
  country?: string | null;
  phoneNumber?: string | null;
  emailAddress?: string | null;
  website?: string | null;
  physicalAddress?: string | null;
  notes?: string | null;
};

dotenv.config();

// Configure logging
const log = logger.child({ module: 'seed' });

/**
 * Type definitions for company data
 */
interface CompanyDetails {
  /** Company/Institution name */
  name: string;
  
  /** Business category */
  category: string;
  
  /** City where the company is located */
  city?: string;
  
  /** Country where the company is located */
  country?: string;
  
  /** Contact phone number */
  phoneNumber?: string;
  
  /** Contact email address */
  emailAddress?: string;
  
  /** Company website URL */
  website?: string;
  
  /** Physical address */
  physicalAddress?: string;
  
  /** Additional notes */
  notes?: string;
}

interface CountryData {
  country: string;
  cities: string[];
  categories: string[];
  companies: CompanyDetails[];
}

// Helper function to generate random contact data
const generateCompany = (country: string, city: string, categories: string[], name: string, details: any) => {
  const category = details.category || categories[Math.floor(Math.random() * categories.length)];
  const domains = ['com', 'org', 'net', 'co.za', 'co.ke', 'co.zw', 'co.tz', 'co.ug', 'co.rw', 'co.bw'];
  const domain = domains[Math.floor(Math.random() * domains.length)];
  const nameSlug = name.toLowerCase().replace(/\s+/g, '').replace(/[^\w-]+/g, '');
  
  return {
    name,
    category,
    city,
    country,
    phoneNumber: details.phoneNumber || `+${Math.floor(1000000000 + Math.random() * 9000000000).toString().slice(0, 12)}`,
    emailAddress: details.emailAddress || `info@${nameSlug}.${domain}`,
    website: details.website || `https://www.${nameSlug}.${domain}`,
    physicalAddress: details.physicalAddress || `${Math.floor(10 + Math.random() * 90)} ${['Main', 'Market', 'Industrial', 'Central', 'Victoria', 'Independence', 'Nkrumah', 'Mandela', 'Kenyatta', 'Nyerere'][Math.floor(Math.random() * 10)]} ${['St', 'Ave', 'Rd', 'Blvd', 'Drive', 'Way', 'Lane'][Math.floor(Math.random() * 7)]}, ${city}`,
    notes: details.notes || `${name} is a leading ${category.toLowerCase()} company in ${city}, ${country}.`,
  };
};

// Define company data by country
const companyData: CountryData[] = [
  // Ghana
  {
    country: 'Ghana',
    cities: ['Accra', 'Kumasi', 'Tamale', 'Sekondi-Takoradi', 'Cape Coast'],
    categories: ['Banking', 'Telecom', 'Hospitality', 'Mining', 'Oil & Gas', 'Manufacturing', 'Retail', 'Healthcare', 'Education', 'Agriculture', 'Construction', 'Transportation', 'Media', 'Technology', 'Insurance'],
    companies: [
      { 
        name: 'MTN Ghana', 
        category: 'Telecom', 
        phoneNumber: '+233 24 430 0000',
        emailAddress: 'customercare@mtn.com.gh',
        website: 'https://www.mtn.com.gh',
        physicalAddress: 'MTN House, Independence Avenue, Accra',
        notes: 'Leading telecommunications company in Ghana' 
      },
      { 
        name: 'Kempinski Hotel Gold Coast City', 
        category: 'Hospitality', 
        phoneNumber: '+233 55 151 0000',
        emailAddress: 'reservations.ghana@kempinski.com',
        website: 'https://www.kempinski.com/accra',
        physicalAddress: 'Gamel Abdul Nasser Avenue, Accra',
        notes: '5-star luxury hotel in the heart of Accra' 
      },
      { name: 'Ecobank Ghana', category: 'Banking' },
      { name: 'Gold Fields Ghana', category: 'Mining' },
      { name: 'Vodafone Ghana', category: 'Telecom' },
      { name: 'Fan Milk Ghana', category: 'Manufacturing' },
      { name: 'Melcom Group', category: 'Retail' },
      { name: 'Korle Bu Teaching Hospital', category: 'Healthcare' },
      { name: 'University of Ghana', category: 'Education' },
      { name: 'Ghana Commercial Bank', category: 'Banking' },
      { name: 'Tullow Oil Ghana', category: 'Oil & Gas' },
      { name: 'Kasapreko Company', category: 'Manufacturing' },
      { name: 'Clydestone Ghana', category: 'Technology' },
      { name: 'Ghana Ports and Harbours Authority', category: 'Transportation' },
      { name: 'Daily Graphic', category: 'Media' },
      { name: 'SIC Insurance', category: 'Insurance' },
      { name: 'Ghana Cocoa Board', category: 'Agriculture' },
      { name: 'Mövenpick Ambassador Hotel', category: 'Hospitality' },
      { name: 'Labadi Beach Hotel', category: 'Hospitality' },
      { name: 'Fidelity Bank Ghana', category: 'Banking' },
      { name: 'CAL Bank', category: 'Banking' },
      { name: 'Zenith Bank Ghana', category: 'Banking' },
      { name: 'Standard Chartered Ghana', category: 'Banking' },
      { name: 'AirtelTigo', category: 'Telecom' },
      { name: 'Glo Ghana', category: 'Telecom' },
      { name: 'Vodacom Business Ghana', category: 'Telecom' },
      { name: 'MTN Business Ghana', category: 'Telecom' },
      { name: 'Ghana Oil Company', category: 'Oil & Gas' },
      { name: 'Bulk Oil Storage and Transportation', category: 'Oil & Gas' },
      { name: 'Tema Oil Refinery', category: 'Oil & Gas' },
      { name: 'Newmont Ghana', category: 'Mining' },
      { name: 'AngloGold Ashanti', category: 'Mining' },
      { name: 'Golden Star Resources', category: 'Mining' },
      { name: 'Perseus Mining', category: 'Mining' },
      { name: 'Asanko Gold', category: 'Mining' },
      { name: 'Ghana Bauxite Company', category: 'Mining' },
      { name: 'Ghana Manganese Company', category: 'Mining' },
      { name: 'Ghana Post', category: 'Logistics' },
      { name: 'DHL Ghana', category: 'Logistics' },
      { name: 'DHL Express Ghana', category: 'Logistics' },
      { name: 'FedEx Ghana', category: 'Logistics' },
      { name: 'UPS Ghana', category: 'Logistics' },
      { name: 'Aramex Ghana', category: 'Logistics' },
      { name: 'Ghana Shippers Authority', category: 'Logistics' },
      { name: 'Ghana Civil Aviation Authority', category: 'Aviation' },
      { name: 'Ghana Airports Company', category: 'Aviation' },
      { name: 'Africa World Airlines', category: 'Aviation' },
      { name: 'Passion Air', category: 'Aviation' },
      { name: 'Antrak Air', category: 'Aviation' },
      { name: 'Starbow Airlines', category: 'Aviation' },
      { name: 'Ghana Airways', category: 'Aviation' },
      { name: 'Ghana International Airlines', category: 'Aviation' },
      { name: 'Ghana Railway Company', category: 'Transportation' },
      { name: 'Metro Mass Transit', category: 'Transportation' },
      { name: 'Intercity STC', category: 'Transportation' },
      { name: 'Vodafone Ghana Foundation', category: 'Non-Profit' },
      { name: 'MTN Ghana Foundation', category: 'Non-Profit' },
      { name: 'Ecobank Foundation', category: 'Non-Profit' },
      { name: 'Fidelity Bank Foundation', category: 'Non-Profit' },
      { name: 'Standard Chartered Foundation', category: 'Non-Profit' },
      { name: 'Zenith Bank Foundation', category: 'Non-Profit' },
      { name: 'Ghana Stock Exchange', category: 'Financial Services' },
      { name: 'Securities and Exchange Commission', category: 'Financial Services' },
      { name: 'National Pensions Regulatory Authority', category: 'Financial Services' },
      { name: 'National Insurance Commission', category: 'Financial Services' },
      { name: 'Bank of Ghana', category: 'Banking' },
      { name: 'Ghana Revenue Authority', category: 'Government' },
      { name: 'Ghana Investment Promotion Centre', category: 'Government' },
      { name: 'Ghana Free Zones Authority', category: 'Government' },
      { name: 'Ghana Export Promotion Authority', category: 'Government' },
      { name: 'Ghana Standards Authority', category: 'Government' },
      { name: 'Food and Drugs Authority', category: 'Government' },
      { name: 'National Communications Authority', category: 'Government' },
      { name: 'National Petroleum Authority', category: 'Government' },
      { name: 'Energy Commission', category: 'Government' },
      { name: 'Public Utilities Regulatory Commission', category: 'Government' },
      { name: 'National Communications Authority', category: 'Government' },
      { name: 'National Media Commission', category: 'Government' },
      { name: 'National Commission on Culture', category: 'Government' },
      { name: 'National Sports Authority', category: 'Government' },
      { name: 'National Youth Authority', category: 'Government' },
      { name: 'National Disaster Management Organisation', category: 'Government' },
      { name: 'National Identification Authority', category: 'Government' },
      { name: 'National Health Insurance Authority', category: 'Government' },
      { name: 'Ghana AIDS Commission', category: 'Government' },
      { name: 'Ghana Atomic Energy Commission', category: 'Government' },
      { name: 'Ghana Space Science and Technology Institute', category: 'Government' },
      { name: 'Ghana Statistical Service', category: 'Government' },
      { name: 'Ghana Tourism Authority', category: 'Government' },
      { name: 'Ghana Museums and Monuments Board', category: 'Government' },
      { name: 'Ghana Library Authority', category: 'Government' },
      { name: 'Ghana Book Development Council', category: 'Government' },
      { name: 'Ghana Publishers Association', category: 'Association' },
      { name: 'Ghana Journalists Association', category: 'Association' },
      { name: 'Ghana Bar Association', category: 'Association' },
      { name: 'Ghana Medical Association', category: 'Association' },
      { name: 'Ghana Registered Nurses Association', category: 'Association' },
      { name: 'Ghana National Association of Teachers', category: 'Association' },
      { name: 'National Association of Graduate Teachers', category: 'Association' },
      { name: 'Ghana National Chamber of Commerce and Industry', category: 'Association' },
      { name: 'Association of Ghana Industries', category: 'Association' },
      { name: 'Ghana Employers Association', category: 'Association' },
      { name: 'Ghana Union of Traders Association', category: 'Association' },
      { name: 'Ghana Real Estate Developers Association', category: 'Association' },
      { name: 'Ghana Automobile Dealers Association', category: 'Association' },
      { name: 'Ghana National Association of Garages', category: 'Association' },
      { name: 'Ghana National Chamber of Pharmacy', category: 'Association' },
      { name: 'Ghana Hotels Association', category: 'Association' },
      { name: 'Tour Operators Union of Ghana', category: 'Association' },
      { name: 'Ghana Tourism Federation', category: 'Association' },
      { name: 'Ghana Association of Bankers', category: 'Association' },
      { name: 'Ghana Insurers Association', category: 'Association' },
      { name: 'Securities Industry Association', category: 'Association' },
      { name: 'Ghana Association of Restructuring and Insolvency Advisors', category: 'Association' },
      { name: 'Ghana Association of Savings and Loans Companies', category: 'Association' },
      { name: 'Ghana Microfinance Institutions Network', category: 'Association' },
      { name: 'Ghana Association of Microfinance Companies', category: 'Association' },
      { name: 'Ghana Association of Forex Bureaux', category: 'Association' },
      { name: 'Ghana Association of Remittance and Transfer Companies', category: 'Association' },
      { name: 'Ghana Association of Money Transfer Operators', category: 'Association' },
      { name: 'Ghana Association of Mobile Money Operators', category: 'Association' },
      { name: 'Ghana Fintech and Payments Association', category: 'Association' },
      { name: 'Ghana Fintech and Innovation Association', category: 'Association' },
      { name: 'Ghana Fintech and Blockchain Association', category: 'Association' },
      { name: 'Ghana Chamber of Telecommunications', category: 'Association' },
      { name: 'Ghana Internet Service Providers Association', category: 'Association' },
      { name: 'Ghana Internet Industry Association', category: 'Association' },
      { name: 'Ghana Internet Society', category: 'Association' },
      { name: 'Ghana ICT and Telecoms Chamber', category: 'Association' },
      { name: 'Ghana Chamber of Bulk Oil Distributors', category: 'Association' },
      { name: 'Ghana Chamber of Mines', category: 'Association' },
      { name: 'Ghana Chamber of Construction Industry', category: 'Association' },
      { name: 'Ghana Real Estate Developers Association', category: 'Association' },
      { name: 'Ghana Real Estate Professionals Association', category: 'Association' },
      { name: 'Ghana Real Estate Agency Council', category: 'Association' },
      { name: 'Ghana Real Estate Developers and Developers Association', category: 'Association' },
      { name: 'Ghana Real Estate Developers and Developers Association of Ghana', category: 'Association' },
      { name: 'Ghana Real Estate Developers and Developers Association of Ghana', category: 'Association' }
    ]
  },
  // Nigeria
  {
    country: 'Nigeria',
    cities: ['Lagos', 'Abuja', 'Port Harcourt', 'Kano', 'Ibadan'],
    categories: ['Banking', 'Telecom', 'Hospitality', 'Oil & Gas', 'Manufacturing', 'Retail', 'Healthcare', 'Education', 'Agriculture', 'Construction', 'Transportation', 'Media', 'Technology', 'Insurance', 'Aviation', 'Power', 'Real Estate', 'Logistics', 'Mining'],
    companies: [
      { 
        name: 'Eko Hotels & Suites',
        category: 'Hotel',
        city: 'Lagos',
        phoneNumber: '+234 1 277 1700',
        emailAddress: 'reservations@ekohotels.com',
        website: 'https://www.ekohotels.com',
        physicalAddress: '1415 Adetokunbo Ademola Street, Victoria Island, Lagos',
        notes: 'Luxury hotel with ocean views and multiple dining options'
      },
      {
        name: 'Zenith Bank',
        category: 'Bank',
        city: 'Lagos',
        phoneNumber: '+234 1 278 7000',
        emailAddress: 'contact@zenithbank.com',
        website: 'https://www.zenithbank.com',
        physicalAddress: 'Plot 84, Ajose Adeogun Street, Victoria Island, Lagos',
        notes: 'One of the largest banks in Nigeria'
      },
      {
        name: 'Dangote Group',
        category: 'Manufacturing',
        city: 'Lagos',
        phoneNumber: '+234 1 448 0815',
        emailAddress: 'info@dangote.com',
        website: 'https://dangote.com',
        physicalAddress: '1 Alfred Rewane Road, Ikoyi, Lagos',
        notes: 'Largest industrial conglomerate in West Africa'
      },
      {
        name: 'Jumia',
        category: 'E-commerce',
        city: 'Lagos',
        phoneNumber: '+234 1 888 7456',
        emailAddress: 'care@jumia.com',
        website: 'https://www.jumia.com.ng',
        physicalAddress: 'No 1, Ebony Road, Ikoyi, Lagos',
        notes: 'Largest e-commerce platform in Africa'
      }
    ]
  },
  
  // South Africa
  {
    country: 'South Africa',
    cities: ['Johannesburg', 'Cape Town', 'Durban', 'Pretoria', 'Port Elizabeth'],
    categories: ['Banking', 'Telecom', 'Hospitality', 'Mining', 'Retail', 'Healthcare', 'Education', 'Agriculture', 'Construction', 'Transportation', 'Media', 'Technology', 'Insurance'],
    companies: [
      {
        name: 'The Table Bay Hotel',
        category: 'Hotel',
        city: 'Cape Town',
        phoneNumber: '+27 21 406 5000',
        emailAddress: 'tablebay.reservations@suninternational.com',
        website: 'https://www.suninternational.com/table-bay',
        physicalAddress: 'Quay 6, Victoria & Alfred Waterfront, Cape Town',
        notes: 'Luxury 5-star hotel with Table Mountain views'
      },
      {
        name: 'Vodacom',
        category: 'Telecom',
        city: 'Johannesburg',
        phoneNumber: '+27 82 1940',
        emailAddress: 'customercare@vodacom.co.za',
        website: 'https://www.vodacom.co.za',
        physicalAddress: 'Vodacom Corporate Park, 082 Vodacom Boulevard, Midrand',
        notes: 'Leading mobile communications company in South Africa'
      },
      {
        name: 'Standard Bank',
        category: 'Bank',
        city: 'Johannesburg',
        phoneNumber: '+27 11 636 9111',
        emailAddress: 'customerservice@standardbank.co.za',
        website: 'https://www.standardbank.co.za',
        physicalAddress: '30 Baker Street, Rosebank, Johannesburg',
        notes: 'Africa\'s largest bank by assets'
      },
      {
        name: 'Shoprite',
        category: 'Retail',
        city: 'Cape Town',
        phoneNumber: '+27 21 980 4000',
        emailAddress: 'customercare@shoprite.co.za',
        website: 'https://www.shoprite.co.za',
        physicalAddress: 'Cnr William Dabs and Old Paarl Road, Brackenfell',
        notes: 'Africa\'s largest supermarket chain'
      }
    ]
  },
  
  // Ethiopia
  {
    country: 'Ethiopia',
    cities: ['Addis Ababa', 'Dire Dawa', 'Mekelle', 'Gondar', 'Bahir Dar'],
    categories: ['Banking', 'Telecom', 'Hospitality', 'Airlines', 'Manufacturing', 'Agriculture', 'Construction', 'Transportation', 'Education'],
    companies: [
      {
        name: 'Sheraton Addis',
        category: 'Hotel',
        city: 'Addis Ababa',
        phoneNumber: '+251 11 517 1717',
        emailAddress: 'sheraton.addis@sheraton.com',
        website: 'https://www.marriott.com/hotels/travel/addlc-sheraton-addis/',
        physicalAddress: 'Taitu Street, Addis Ababa',
        notes: 'Luxury hotel in the heart of Addis Ababa'
      },
      {
        name: 'Ethiopian Airlines',
        category: 'Airline',
        city: 'Addis Ababa',
        phoneNumber: '+251 11 517 8100',
        emailAddress: 'contact@ethiopianairlines.com',
        website: 'https://www.ethiopianairlines.com',
        physicalAddress: 'Bole International Airport, Addis Ababa',
        notes: 'Flag carrier of Ethiopia and Africa\'s largest airline'
      },
      {
        name: 'Dashen Bank',
        category: 'Bank',
        city: 'Addis Ababa',
        phoneNumber: '+251 11 554 5858',
        emailAddress: 'info@dashenbanksc.com',
        website: 'https://www.dashenbanksc.com',
        physicalAddress: 'Africa Avenue, Nifasilk-Lafto Sub City, Addis Ababa',
        notes: 'One of the most reputable banks in Ethiopia'
      }
    ]
  },
  
  // Rwanda
  {
    country: 'Rwanda',
    cities: ['Kigali', 'Butare', 'Gisenyi', 'Musanze', 'Gitarama'],
    categories: ['Banking', 'Telecom', 'Hospitality', 'Tourism', 'Agriculture', 'Education'],
    companies: [
      {
        name: 'Kigali Marriott Hotel',
        category: 'Hotel',
        city: 'Kigali',
        phoneNumber: '+250 222 111 000',
        emailAddress: 'kigali.marriott@marriott.com',
        website: 'https://www.marriott.com/hotels/travel/kglmc-kigali-marriott-hotel/',
        physicalAddress: 'KN 3 Avenue, Nyarugenge District, Kigali',
        notes: 'Luxury hotel in the heart of Kigali'
      },
      {
        name: 'MTN Rwanda',
        category: 'Telecom',
        city: 'Kigali',
        phoneNumber: '+250 78 830 1000',
        emailAddress: 'customercare@mtn.co.rw',
        website: 'https://www.mtn.co.rw',
        physicalAddress: 'KG 7 Ave, Kigali',
        notes: 'Leading telecommunications company in Rwanda'
      },
      {
        name: 'Bank of Kigali',
        category: 'Bank',
        city: 'Kigali',
        phoneNumber: '+250 788 190 190',
        emailAddress: 'info@bk.rw',
        website: 'https://www.bk.rw',
        physicalAddress: 'KN4 Avenue, Kigali',
        notes: 'Largest commercial bank in Rwanda'
      }
    ]
  },
  
  // Kenya
  {
    country: 'Kenya',
    cities: ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret'],
    categories: ['Banking', 'Telecom', 'Hospitality', 'Agriculture', 'Manufacturing', 'Technology', 'Transportation'],
    companies: [
      {
        name: 'Safaricom',
        category: 'Telecom',
        city: 'Nairobi',
        phoneNumber: '+254 722 002 100',
        emailAddress: 'customercare@safaricom.co.ke',
        website: 'https://www.safaricom.co.ke',
        physicalAddress: 'Safaricom House, Waiyaki Way, Westlands, Nairobi',
        notes: 'Leading telecommunications company in Kenya'
      }
    ]
  },
  
  // Togo
  {
    country: 'Togo',
    cities: ['Lomé', 'Sokodé', 'Kara', 'Atakpamé', 'Palimé'],
    categories: ['Banking', 'Telecom', 'Agriculture', 'Mining', 'Manufacturing'],
    companies: [
      {
        name: 'Ecobank',
        category: 'Bank',
        city: 'Lomé',
        phoneNumber: '+228 22 23 20 00',
        emailAddress: 'contact@ecobank.com',
        website: 'https://www.ecobank.com',
        physicalAddress: '2365, Boulevard du Mono, Lomé',
        notes: 'Pan-African banking group with operations in 33 countries'
      }
    ]
  },
  // Nigeria
  {
    country: 'Nigeria',
    cities: ['Lagos', 'Abuja', 'Port Harcourt', 'Kano', 'Ibadan'],
    categories: ['Banking', 'Telecom', 'Hospitality', 'Oil & Gas', 'Manufacturing', 'Retail', 'Healthcare', 'Education', 'Agriculture', 'Construction', 'Transportation', 'Media', 'Technology', 'Insurance', 'Aviation', 'Power', 'Real Estate', 'Logistics', 'Mining'],
    companies: [
      { 
        name: 'MTN Nigeria', 
        category: 'Telecom', 
        city: 'Lagos',
        phoneNumber: '+234 1 270 0000',
        emailAddress: 'customercare@mtn.com.ng',
        website: 'https://www.mtn.ng',
        physicalAddress: 'Golden Plaza, Falomo, Ikoyi, Lagos',
        notes: 'Leading telecommunications company in Nigeria' 
      },
      { 
        name: 'Dangote Group', 
        category: 'Manufacturing', 
        city: 'Lagos',
        phoneNumber: '+234 1 448 0815',
        emailAddress: 'info@dangote.com',
        website: 'https://www.dangote.com',
        physicalAddress: '1 Alfred Rewane Road, Ikoyi, Lagos',
        notes: 'Largest industrial conglomerate in West Africa' 
      },
      { name: 'Zenith Bank', category: 'Banking', city: 'Lagos' },
      { name: 'Guaranty Trust Bank', category: 'Banking', city: 'Lagos' },
      { name: 'Access Bank', category: 'Banking', city: 'Lagos' },
      { name: 'First Bank of Nigeria', category: 'Banking', city: 'Lagos' },
      { name: 'United Bank for Africa', category: 'Banking', city: 'Lagos' },
      { name: 'Airtel Nigeria', category: 'Telecom', city: 'Lagos' },
      { name: 'Glo Mobile', category: 'Telecom', city: 'Lagos' },
      { name: 'NNPC', category: 'Oil & Gas', city: 'Abuja' },
      { name: 'Shell Nigeria', category: 'Oil & Gas', city: 'Lagos' },
      { name: 'Chevron Nigeria', category: 'Oil & Gas', city: 'Lagos' },
      { name: 'Eko Hotels & Suites', category: 'Hospitality', city: 'Lagos' },
      { name: 'Transcorp Hilton', category: 'Hospitality', city: 'Abuja' },
      { name: 'Nestle Nigeria', category: 'Manufacturing', city: 'Lagos' },
      { name: 'Dangote Cement', category: 'Manufacturing', city: 'Lagos' },
      { name: 'Shoprite Nigeria', category: 'Retail', city: 'Lagos' },
      { name: 'Lagos University Teaching Hospital', category: 'Healthcare', city: 'Lagos' },
      { name: 'University of Ibadan', category: 'Education', city: 'Ibadan' },
      { name: 'University of Lagos', category: 'Education', city: 'Lagos' },
      { name: 'Dangote Farms', category: 'Agriculture', city: 'Kano' },
      { name: 'Julius Berger Nigeria', category: 'Construction', city: 'Abuja' },
      { name: 'Dangote Refinery', category: 'Oil & Gas', city: 'Lagos' },
      { name: 'Lagos State Government', category: 'Government', city: 'Lagos' },
      { name: 'Nigerian Stock Exchange', category: 'Financial Services', city: 'Lagos' },
      { name: 'Arik Air', category: 'Aviation', city: 'Lagos' },
      { name: 'Air Peace', category: 'Aviation', city: 'Lagos' },
      { name: 'Channels TV', category: 'Media', city: 'Lagos' },
      { name: 'Andela', category: 'Technology', city: 'Lagos' },
      { name: 'Flutterwave', category: 'Technology', city: 'Lagos' },
      { name: 'Jumia Nigeria', category: 'E-commerce', city: 'Lagos' },
      { name: 'AXA Mansard', category: 'Insurance', city: 'Lagos' },
      { name: 'Ikeja Electric', category: 'Power', city: 'Lagos' },
      { name: 'UACN Property Development Company', category: 'Real Estate', city: 'Lagos' },
      { name: 'DHL Nigeria', category: 'Logistics', city: 'Lagos' }
    ]
  }
];

// Generate contacts from company data
const generateContacts = () => {
  const contacts: Array<{
    name: string;
    category: string;
    city: string;
    country: string;
    phoneNumber?: string;
    emailAddress?: string;
    website?: string;
    physicalAddress?: string;
    notes?: string;
  }> = [];
  
  companyData.forEach((countryData) => {
    const defaultCity = countryData.cities?.[0] || 'Unknown';
    const defaultCountry = countryData.country || 'Unknown';
    
    countryData.companies?.forEach(company => {
      const city = company.city || defaultCity;
      const country = company.country || defaultCountry;
      
      contacts.push({
        name: company.name,
        category: company.category,
        city,
        country,
        phoneNumber: company.phoneNumber,
        emailAddress: company.emailAddress,
        website: company.website,
        physicalAddress: company.physicalAddress || `${company.name}, ${city}, ${country}`,
        notes: company.notes
      });
    });
  });
  
  return contacts;
};

// Process and format the African institutions data
const processInstitutions = (institutions: any[]) => {
  return institutions.map(institution => ({
    name: institution.name,
    category: institution.category,
    city: institution.city || 'Unknown',
    country: institution.country,
    phoneNumber: institution.phoneNumber || null,
    emailAddress: institution.emailAddress || null,
    website: institution.website || null,
    physicalAddress: institution.physicalAddress || null,
    notes: institution.notes || `${institution.name} is a ${institution.category} institution in ${institution.city}, ${institution.country}.`
  }));
};

/**
 * Main function to seed the database with initial data
 */
const seedDatabase = async () => {
  try {
    log.info('Starting database seeding...');
    
    // Check if we're in production
    if (process.env.NODE_ENV === 'production') {
      const count = await Contact.count();
      if (count > 0) {
        log.warn('Production database already has data. Aborting seed.');
        return;
      }
    }

    // Sync database
    log.info('Syncing database...');
    await sequelize.sync({ force: process.env.NODE_ENV !== 'production' });
    log.info('Database synced');

    // Generate and import company contacts
    log.info('Generating company contacts...');
    const companyContacts = generateContacts();
    
    // Process African institutions data
    log.info('Processing African institutions...');
    const institutionContacts = processInstitutions(africanInstitutions);
    
    // Combine both data sources
    const allContacts = [...companyContacts, ...institutionContacts];
    
    // Shuffle the array to mix the data sources
    const shuffledContacts = allContacts.sort(() => Math.random() - 0.5);
    
    // Create contacts one by one to ensure proper model validation
    let createdCount = 0;
    const totalContacts = shuffledContacts.length;
    
    log.info(`Importing ${totalContacts} contacts...`);
    
    // Process in smaller batches to avoid memory issues
    const BATCH_SIZE = 10;
    
    for (let i = 0; i < totalContacts; i += BATCH_SIZE) {
      const batch = shuffledContacts.slice(i, i + BATCH_SIZE);
      
      await sequelize.transaction(async (t) => {
        for (const contact of batch) {
          try {
            // Create the contact directly with type assertion
            await Contact.create({
              name: contact.name,
              category: contact.category,
              city: contact.city || null,
              country: contact.country || null,
              phoneNumber: contact.phoneNumber || null,
              emailAddress: contact.emailAddress || null,
              website: contact.website || null,
              physicalAddress: contact.physicalAddress || null,
              notes: contact.notes || null,
            } as any, { transaction: t });
            
            createdCount++;
            if (createdCount % 10 === 0) {
              log.info(`Imported ${createdCount}/${totalContacts} contacts`);
            }
          } catch (error) {
            log.error(`Error creating contact ${contact.name}:`, error);
            // Continue with the next contact even if one fails
          }
        }
      });
      
      log.info(`Processed batch ${Math.floor(i / BATCH_SIZE) + 1}/${Math.ceil(totalContacts / BATCH_SIZE)}`);
    }
    
    log.info(`✅ Successfully seeded database with ${createdCount} contacts`);
  } catch (error) {
    log.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    try {
      await sequelize.close();
      log.info('Database connection closed');
    } catch (closeError) {
      log.error('Error closing database connection:', closeError);
    }
    process.exit(0);
  }
};

seedDatabase();
