-- Creates the API roles and the empty board schema. An administrator runs it once in each database,
-- before the first migration. It can run again. psql reads both passwords from the environment.
\set ON_ERROR_STOP on
\getenv migration_password BOARD_MIGRATION_PASSWORD
\getenv runtime_password BOARD_RUNTIME_PASSWORD

SELECT format('CREATE ROLE %I', name)
FROM unnest(ARRAY['board_migration', 'board_runtime']) AS name
WHERE NOT EXISTS (SELECT FROM pg_roles WHERE rolname = name)
\gexec

ALTER ROLE board_migration LOGIN PASSWORD :'migration_password';
ALTER ROLE board_runtime LOGIN PASSWORD :'runtime_password';

CREATE SCHEMA IF NOT EXISTS board AUTHORIZATION board_migration;
GRANT USAGE ON SCHEMA board TO board_runtime;

-- Every table that a migration creates is ready for the running API.
ALTER DEFAULT PRIVILEGES FOR ROLE board_migration IN SCHEMA board
    GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO board_runtime;
