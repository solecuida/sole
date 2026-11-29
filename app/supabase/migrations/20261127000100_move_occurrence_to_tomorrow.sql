-- RPC: mover al día siguiente un pendiente atrasado de algo que es de una sola vez.
-- Cambia la fecha de la regla `once` y borra las ocurrencias aún sin marcar; la app
-- materializa las de mañana después. Lo ya marcado no se toca.
create function public.move_occurrence_to_tomorrow(p_occurrence uuid) returns date
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_occ public.reminder_occurrences;
  v_reminder public.reminders;
  v_role public.member_role;
  v_new date;
begin
  if v_uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select * into v_occ from public.reminder_occurrences o where o.id = p_occurrence for update;
  if not found then
    raise exception 'not_found' using errcode = 'P0002';
  end if;
  v_role := private.member_role_of(v_occ.circle_id);
  if v_role is null or v_role not in ('caregiver', 'family') then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  if exists (select 1 from public.circles c where c.id = v_occ.circle_id and c.closed_at is not null) then
    raise exception 'conflict' using errcode = 'P0001', detail = 'circle_closed';
  end if;
  select * into v_reminder from public.reminders r where r.id = v_occ.reminder_id for update;
  if v_occ.kind <> 'main'
    or v_occ.status not in ('pending', 'snoozed')
    or not found
    or not v_reminder.active
    or v_reminder.kind = 'medication'
    or v_reminder.rule ->> 'freq' is distinct from 'once' then
    raise exception 'not_movable' using errcode = '22023';
  end if;
  v_new := v_occ.local_date + 1;
  update public.reminders r set
    rule = jsonb_set(
      jsonb_set(r.rule, '{date}', to_jsonb(v_new::text)),
      '{startDate}', to_jsonb(v_new::text)
    )
  where r.id = v_reminder.id;
  delete from public.reminder_occurrences o
  where o.reminder_id = v_reminder.id and o.status in ('pending', 'snoozed');
  return v_new;
end
$$;

revoke all on function public.move_occurrence_to_tomorrow(uuid) from public, anon;
grant execute on function public.move_occurrence_to_tomorrow(uuid) to authenticated;
