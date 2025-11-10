-- Create the database if it doesn't exist
SELECT 'CREATE DATABASE ai_platform'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'ai_platform')\gexec

-- Connect to the database
\c ai_platform

-- Create the public schema if it doesn't exist
CREATE SCHEMA IF NOT EXISTS public;

-- Grant necessary permissions
GRANT ALL ON SCHEMA public TO postgres;
GRANT ALL ON SCHEMA public TO public;

-- Create a test table to verify the setup
CREATE TABLE IF NOT EXISTS public.test_table (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insert a test record
INSERT INTO public.test_table (name) VALUES ('test_record') ON CONFLICT DO NOTHING;
