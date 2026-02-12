-- FastFood Database Initialization Script
-- This script runs automatically when the container starts for the first time

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "vector";

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE fastfood_db TO fastfood;

-- Log successful initialization
DO $$
BEGIN
  RAISE NOTICE '✅ FastFood database initialized successfully!';
  RAISE NOTICE '📦 Extensions enabled: uuid-ossp, vector';
END $$;

