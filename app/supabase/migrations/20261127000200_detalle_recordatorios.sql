-- Detalle de un recordatorio: dónde, quién va, qué llevar y una nota.
-- Los cuatro campos van cifrados con src/lib/crypto/field.ts (texto 'v<n>.…').

alter table public.reminders
  add column place_enc text check (place_enc is null or place_enc ~ '^v[0-9]+\.'),
  add column companion_enc text check (companion_enc is null or companion_enc ~ '^v[0-9]+\.'),
  add column bring_enc text check (bring_enc is null or bring_enc ~ '^v[0-9]+\.'),
  add column note_enc text check (note_enc is null or note_enc ~ '^v[0-9]+\.');

comment on column public.reminders.place_enc is 'Dónde. Cifrado con src/lib/crypto/field.ts.';
comment on column public.reminders.companion_enc is 'Quién va. Cifrado con src/lib/crypto/field.ts.';
comment on column public.reminders.bring_enc is 'Qué llevar. Cifrado con src/lib/crypto/field.ts.';
comment on column public.reminders.note_enc is 'Nota. Cifrada con src/lib/crypto/field.ts.';

-- el insert ya es a nivel de tabla (cubre columnas nuevas); el update es por columna
grant update (place_enc, companion_enc, bring_enc, note_enc) on public.reminders to authenticated;
