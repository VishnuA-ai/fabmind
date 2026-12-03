# Database Schema

The initial persistence model includes an `analysis_records` table with module, status, summary, and timestamp fields. Production extension can add users, workspaces, datasets, uploads, experiments, reports, conversations, investigations, simulations, and audit records. Large binaries remain in local/object storage with metadata in the database.
