-- Applied to Neon development branch br-orange-cake-bhkl0lsz on 2026-12-19.
-- Additive foundation schema only; no content records imported.

CREATE TABLE content_items (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 content_type text NOT NULL CHECK (content_type IN ('profile','education','experience','project','product','credential','skill','research','lab','contribution','publication','organization','award','achievement')),
 slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
 ownership_basis text NOT NULL CHECK (ownership_basis IN ('owner_owned','owner_contribution','external_organization','third_party_reference','platform_operational')),
 visibility text NOT NULL DEFAULT 'owner_private' CHECK (visibility IN ('public','owner_private','sensitive','operational')),
 status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','review','published','archived')),
 featured boolean NOT NULL DEFAULT false, sort_order integer NOT NULL DEFAULT 0,
 payload jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(payload)='object'),
 payload_version integer NOT NULL DEFAULT 1 CHECK (payload_version>0), source_reference text,
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
 published_at timestamptz, archived_at timestamptz, version integer NOT NULL DEFAULT 1 CHECK (version>0),
 CHECK ((status='published' AND visibility='public' AND published_at IS NOT NULL) OR status<>'published'),
 CHECK ((status='archived' AND archived_at IS NOT NULL) OR status<>'archived')
);
CREATE TABLE content_translations (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), content_id uuid NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
 locale text NOT NULL CHECK(locale IN ('ar','en')), title text NOT NULL CHECK(length(trim(title))>0),
 summary text, body jsonb NOT NULL DEFAULT '{}'::jsonb CHECK(jsonb_typeof(body)='object'),
 seo_title text, seo_description text,
 translation_status text NOT NULL DEFAULT 'draft' CHECK(translation_status IN ('draft','review','complete')),
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(content_id,locale)
);
CREATE TABLE content_relations (
 source_content_id uuid NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
 target_content_id uuid NOT NULL REFERENCES content_items(id) ON DELETE RESTRICT,
 relation_type text NOT NULL CHECK(relation_type IN ('related','demonstrates_skill','issued_by','authored_with','belongs_to','references')),
 sort_order integer NOT NULL DEFAULT 0, created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(source_content_id,target_content_id,relation_type), CHECK(source_content_id<>target_content_id)
);
CREATE TABLE media_assets (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 storage_provider text NOT NULL CHECK(storage_provider IN ('cloudflare_r2','neon_object_storage','external')),
 storage_key text NOT NULL, original_filename text NOT NULL, detected_mime_type text NOT NULL,
 byte_size bigint NOT NULL CHECK(byte_size>0), checksum_sha256 char(64),
 visibility text NOT NULL DEFAULT 'owner_private' CHECK(visibility IN ('public','owner_private','sensitive')),
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','ready','quarantined','deleted')),
 metadata jsonb NOT NULL DEFAULT '{}'::jsonb CHECK(jsonb_typeof(metadata)='object'),
 uploaded_by_auth_user_id text, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
 deleted_at timestamptz, UNIQUE(storage_provider,storage_key)
);
CREATE TABLE media_translations (
 media_id uuid NOT NULL REFERENCES media_assets(id) ON DELETE CASCADE,
 locale text NOT NULL CHECK(locale IN ('ar','en')), alt_text text NOT NULL CHECK(length(trim(alt_text))>0),
 caption text, PRIMARY KEY(media_id,locale)
);
CREATE TABLE content_media (
 content_id uuid NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
 media_id uuid NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
 media_role text NOT NULL CHECK(media_role IN ('cover','gallery','certificate','attachment','avatar','illustration')),
 sort_order integer NOT NULL DEFAULT 0, created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(content_id,media_id,media_role)
);
CREATE TABLE taxonomy_terms (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 taxonomy text NOT NULL CHECK(taxonomy IN ('skill','technology','category','topic','issuer','tag')),
 slug text NOT NULL, label_ar text NOT NULL, label_en text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(taxonomy,slug)
);
CREATE TABLE content_terms (
 content_id uuid NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
 term_id uuid NOT NULL REFERENCES taxonomy_terms(id) ON DELETE RESTRICT, PRIMARY KEY(content_id,term_id)
);
CREATE TABLE content_revisions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), content_id uuid NOT NULL REFERENCES content_items(id) ON DELETE RESTRICT,
 version integer NOT NULL CHECK(version>0), snapshot jsonb NOT NULL CHECK(jsonb_typeof(snapshot)='object'),
 changed_by_auth_user_id text, change_summary text, created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(content_id,version)
);
CREATE TABLE admin_accounts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), auth_user_id text NOT NULL UNIQUE, email text NOT NULL,
 role text NOT NULL DEFAULT 'owner' CHECK(role='owner'), status text NOT NULL DEFAULT 'active' CHECK(status IN ('active','disabled')),
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(), last_login_at timestamptz
);
CREATE UNIQUE INDEX admin_accounts_single_active_owner ON admin_accounts(role) WHERE role='owner' AND status='active';
CREATE UNIQUE INDEX admin_accounts_email_lower_unique ON admin_accounts(lower(email));
CREATE TABLE audit_events (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), actor_auth_user_id text, action text NOT NULL,
 entity_type text, entity_id uuid, outcome text NOT NULL CHECK(outcome IN ('success','denied','failure')),
 request_id text, ip_digest char(64), user_agent text,
 metadata jsonb NOT NULL DEFAULT '{}'::jsonb CHECK(jsonb_typeof(metadata)='object'), created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE site_settings (
 setting_key text PRIMARY KEY CHECK(length(trim(setting_key))>0), setting_value jsonb NOT NULL,
 visibility text NOT NULL DEFAULT 'owner_private' CHECK(visibility IN ('public','owner_private','operational')),
 updated_by_auth_user_id text, updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX content_items_type_status_order_idx ON content_items(content_type,status,sort_order,updated_at DESC);
CREATE INDEX content_items_publication_idx ON content_items(visibility,status,published_at DESC);
CREATE INDEX content_translations_locale_title_idx ON content_translations(locale,title);
CREATE INDEX content_relations_target_idx ON content_relations(target_content_id,relation_type);
CREATE INDEX media_assets_visibility_status_idx ON media_assets(visibility,status,created_at DESC);
CREATE INDEX content_media_media_idx ON content_media(media_id);
CREATE INDEX content_revisions_content_created_idx ON content_revisions(content_id,created_at DESC);
CREATE INDEX audit_events_created_idx ON audit_events(created_at DESC);
CREATE INDEX audit_events_actor_created_idx ON audit_events(actor_auth_user_id,created_at DESC);