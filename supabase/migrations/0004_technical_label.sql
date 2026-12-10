-- ============================================================================
-- AvsarPath — "Technical" label
--
-- Categories are by recruiting body (an RRB JE notice stays under Railways), so
-- "Technical" is a LABEL a listing carries alongside its category, not a
-- category. It marks listings with JE, AE, technician, ALP or other ITI /
-- diploma / engineering posts and drives the public `?field=technical` filter
-- and the homepage "Technical jobs" tile.
--
-- A new column on an existing table: the opportunities RLS policies
-- (public read = published + verified; admins manage all) and the table-level
-- grants from 0001 already cover it, so no new policy or grant is needed.
-- ============================================================================

alter table public.opportunities
  add column if not exists is_technical boolean not null default false;

comment on column public.opportunities.is_technical is
  'Listing has technical posts (JE/AE/technician/ALP/ITI/diploma/engineering). A label alongside the category, not a category.';
