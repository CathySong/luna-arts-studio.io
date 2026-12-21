delete from public.website_classes
where lower(trim(title)) in ('adult drawing class', 'adult drawing')
  and lower(trim(day)) = 'wednesday'
  and start_time in ('10:00 AM', '10:00', '10 AM');

insert into public.website_course_pricing
  (course_key, title, price, price_unit, public_note, active, sort_order, updated_at)
values
  ('private-lesson', 'Private Lesson', 85, 'per hour', 'Please contact us to schedule', true, 100, now())
on conflict (course_key) do update set
  title = excluded.title,
  price = excluded.price,
  price_unit = excluded.price_unit,
  public_note = excluded.public_note,
  active = excluded.active,
  updated_at = now();
