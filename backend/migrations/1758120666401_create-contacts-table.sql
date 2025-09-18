-- Up Migration

-- Create extension for pg_trgm which is needed for text search
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Create contacts table
CREATE TABLE IF NOT EXISTS contacts (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  city VARCHAR(100) NOT NULL,
  country VARCHAR(100) NOT NULL,
  phone_number VARCHAR(50),
  email_address VARCHAR(255),
  website VARCHAR(255),
  physical_address TEXT,
  notes TEXT,
  search_vector TSVECTOR,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_contacts_name ON contacts USING GIN (name gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_contacts_category ON contacts (category);
CREATE INDEX IF NOT EXISTS idx_contacts_city ON contacts (city);
CREATE INDEX IF NOT EXISTS idx_contacts_country ON contacts (country);
CREATE INDEX IF NOT EXISTS idx_contacts_search_vector ON contacts USING GIN (search_vector);

-- Create a trigger to update the search_vector column
CREATE OR REPLACE FUNCTION update_search_vector() RETURNS trigger AS $$
BEGIN
  NEW.search_vector := to_tsvector('english', 
    COALESCE(NEW.name, '') || ' ' ||
    COALESCE(NEW.category, '') || ' ' ||
    COALESCE(NEW.city, '') || ' ' ||
    COALESCE(NEW.country, '') || ' ' ||
    COALESCE(NEW.physical_address, '') || ' ' ||
    COALESCE(NEW.notes, '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create the trigger if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger 
    WHERE tgname = 'update_contacts_search_vector'
  ) THEN
    CREATE TRIGGER update_contacts_search_vector
    BEFORE INSERT OR UPDATE ON contacts
    FOR EACH ROW EXECUTE FUNCTION update_search_vector();
  END IF;
END $$;

-- Down Migration