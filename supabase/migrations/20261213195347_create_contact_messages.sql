/*
# Create contact_messages table

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — sender's name from the portfolio contact form
  - `email` (text, not null) — sender's reply-to email
  - `message` (text, not null) — the message body
  - `created_at` (timestamptz, defaults to now)

2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT to `anon` and `authenticated` so the public contact form can submit.
- Allow anon INSERT only — nobody can read, update, or delete messages through the public API.
- Grant SELECT to `service_role` so the site owner can read messages with elevated tooling if needed.

3. Notes
- Single-tenant portfolio: no sign-in, so policies target anon + authenticated.
- INSERT-only access means submitted messages cannot be listed or tampered with from the browser.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON contact_messages TO anon, authenticated;
GRANT SELECT ON contact_messages TO service_role;

DROP POLICY IF EXISTS "contact_messages_insert" ON contact_messages;
CREATE POLICY "Anyone can submit a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 1 AND 120
  AND char_length(email) BETWEEN 3 AND 200
  AND char_length(message) BETWEEN 1 AND 5000
);
