-- Add optimistic-concurrency operation marker for atomic content mutations.
ALTER TABLE content_items ADD COLUMN last_operation_id uuid;