insert into public.website_course_pricing
  (course_key, title, price, price_unit, active, sort_order, updated_at)
select distinct
  trim(both '-' from lower(regexp_replace(trim(title), '[^a-zA-Z0-9]+', '-', 'g'))),
  title,
  40,
  'per class',
  true,
  min(sort_order),
  now()
from public.website_classes
group by title
on conflict (course_key) do update set
  title = excluded.title,
  price = excluded.price,
  price_unit = excluded.price_unit,
  updated_at = now();

update public.website_course_pricing
set price = 40,
    price_unit = 'per class',
    updated_at = now()
where course_key <> 'private-lesson';
