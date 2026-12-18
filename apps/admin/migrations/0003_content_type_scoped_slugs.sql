-- Allow the same slug in distinct content families (e.g. project/network-defense and credential/network-defense).
ALTER TABLE content_items DROP CONSTRAINT content_items_slug_key;
ALTER TABLE content_items ADD CONSTRAINT content_items_type_slug_unique UNIQUE (content_type, slug);