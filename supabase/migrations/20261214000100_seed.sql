-- Seed data matching the original mockups. Safe to re-run.

insert into public.parents (id, name, avatar_url) values
  ('11111111-1111-4111-8111-111111111111', 'Budi Pratama', '/avatars/budi.svg'),
  ('22222222-2222-4222-8222-222222222222', 'Rina Sari', null),
  ('33333333-3333-4333-8333-333333333333', 'Hendra Wijaya', null),
  ('44444444-4444-4444-8444-444444444444', 'Meilani Kusuma', null),
  ('55555555-5555-4555-8555-555555555555', 'Dedi Pratama', null),
  ('66666666-6666-4666-8666-666666666666', 'Andi Santoso', null),
  ('77777777-7777-4777-8777-777777777777', 'Joko Nugroho', null)
on conflict (id) do nothing;

insert into public.kids
  (id, name, age, class, avatar_url, parent_id, sort, in_attendance)
values
  ('aaaaaaaa-aaaa-4aaa-8aaa-000000000001', 'Leo Pratama', 6, 'Primary', '/avatars/leo.svg', '11111111-1111-4111-8111-111111111111', 1, false),
  ('aaaaaaaa-aaaa-4aaa-8aaa-000000000002', 'Amara Putri', 4, 'Toddlers', '/avatars/amara.svg', '22222222-2222-4222-8222-222222222222', 2, true),
  ('aaaaaaaa-aaaa-4aaa-8aaa-000000000003', 'Chloe Wijaya', 8, 'Primary', '/avatars/chloe.svg', '33333333-3333-4333-8333-333333333333', 3, true),
  ('aaaaaaaa-aaaa-4aaa-8aaa-000000000004', 'Elisa Kusuma', 5, 'Toddlers', '/avatars/elisa.svg', '44444444-4444-4444-8444-444444444444', 4, true),
  ('aaaaaaaa-aaaa-4aaa-8aaa-000000000005', 'Bima Pratama', 6, 'Primary', '/avatars/bima.svg', '55555555-5555-4555-8555-555555555555', 5, true),
  ('aaaaaaaa-aaaa-4aaa-8aaa-000000000006', 'Daniel Santoso', 10, 'Juniors', '/avatars/daniel-kid.svg', '66666666-6666-4666-8666-666666666666', 6, true),
  ('aaaaaaaa-aaaa-4aaa-8aaa-000000000007', 'Fajar Nugroho', 7, 'Primary', '/avatars/fajar.svg', '77777777-7777-4777-8777-777777777777', 7, true)
on conflict (id) do nothing;

insert into public.parent_links (parent_id, kid_id) values
  ('11111111-1111-4111-8111-111111111111', 'aaaaaaaa-aaaa-4aaa-8aaa-000000000001'),
  ('11111111-1111-4111-8111-111111111111', 'aaaaaaaa-aaaa-4aaa-8aaa-000000000002')
on conflict do nothing;

insert into public.teachers (id, name, class, avatar_url, on_duty, sort) values
  ('bbbbbbbb-bbbb-4bbb-8bbb-000000000001', 'Kak Sarah', 'Toddlers', '/avatars/sarah.svg', true, 1),
  ('bbbbbbbb-bbbb-4bbb-8bbb-000000000002', 'Kak Daniel', 'Primary', '/avatars/daniel-teacher.svg', true, 2),
  ('bbbbbbbb-bbbb-4bbb-8bbb-000000000003', 'Kak Rina', 'Toddlers', '/avatars/rina.svg', false, 3),
  ('bbbbbbbb-bbbb-4bbb-8bbb-000000000004', 'Kak Kevin', 'Juniors', '/avatars/kevin.svg', false, 4)
on conflict (id) do nothing;

insert into public.lessons
  (id, slug, title, reference, verse, date_label, tag, month, day, pastel, theme,
   summary, memory_verse, memory_ref, attachment_name, attachment_size, is_featured, sort)
values
  ('cccccccc-cccc-4ccc-8ccc-000000000001', 'david-and-goliath', 'David and Goliath',
   '1 Samuel 17:1–50', '1 Samuel 17', 'Sun, 14 Dec', 'All Classes', 'NOV', '30',
   'bg-pastel-purple', 'Courage',
   ARRAY[
     $t$Even though David was the youngest and smallest shepherd boy, he trusted God completely when facing the giant Goliath. Courage does not come from how big we are, but from knowing God is always with us.$t$,
     $t$Parents can ask their child this week: "What is one big thing you can pray about and trust God to help you with?"$t$
   ],
   $t$"The Lord is my strength and my shield; my heart trusts in Him." — Psalm 28:7$t$,
   'Psalm 28:7', 'Coloring & Activity Sheet.pdf', '1.2 MB', false, 2),
  ('cccccccc-cccc-4ccc-8ccc-000000000002', 'good-samaritan', 'The Good Samaritan',
   'Luke 10:25–37', 'Luke 10', 'Sun, 7 Dec', 'All Classes', 'DEC', '7',
   'bg-pastel-coral', 'Kindness',
   ARRAY[
     $t$A traveler was hurt on the road, and two people walked past him. A Samaritan stopped, bandaged his wounds, and paid for his care. Kindness is loving the person in front of us, even when it costs us something.$t$,
     $t$Parents can ask their child this week: "Who can you help this week, even if it is inconvenient?"$t$
   ],
   $t$"Love your neighbor as yourself." — Leviticus 19:18$t$,
   'Leviticus 19:18', 'Coloring & Activity Sheet.pdf', '1.1 MB', false, 1),
  ('cccccccc-cccc-4ccc-8ccc-000000000003', 'birth-of-jesus', 'The Birth of Jesus',
   'Luke 2:1–20', 'Luke 2', 'Sun, 21 Dec', 'Primary & Toddlers', 'DEC', '21',
   'bg-pastel-mint', 'Joy',
   ARRAY[
     $t$Jesus was born in a stable, and the angels announced good news to shepherds in the fields. God keeps His promises, and the birth of Jesus is the best gift we celebrate at Christmas.$t$,
     $t$Parents can ask their child this week: "What makes you happy about Jesus?"$t$
   ],
   $t$"Today in the town of David a Savior has been born to you; he is the Messiah, the Lord." — Luke 2:11$t$,
   'Luke 2:11', null, null, false, 3),
  ('cccccccc-cccc-4ccc-8ccc-000000000004', 'daniel-lions-den', 'Daniel & the Lions'' Den',
   'Daniel 6', 'Daniel 6', 'Sun, 23 Nov', 'Juniors', 'NOV', '23',
   'bg-pastel-yellow', 'Courage',
   ARRAY[
     $t$Daniel kept praying to God even when it was against the law. He was thrown into the lions'' den, but God protected him all night long. Staying faithful is worth it.$t$,
     $t$Parents can ask their child this week: "What helps you keep doing the right thing when it is hard?"$t$
   ],
   $t$"The Lord is my strength and my shield; my heart trusts in Him." — Psalm 28:7$t$,
   'Psalm 28:7', null, null, false, 4),
  ('cccccccc-cccc-4ccc-8ccc-000000000005', 'noahs-ark', 'Noah''s Ark',
   'Genesis 6–9', 'Genesis 6–9', 'Sun, 14 Dec', 'All Classes', 'DEC', '14',
   'bg-pastel-yellow', 'Obedience',
   ARRAY[
     $t$God told Noah to build an ark, and Noah obeyed even though he had never seen rain. God took care of Noah, his family, and every animal on the boat.$t$,
     $t$Parents can ask their child this week: "What is one big thing you can pray about and trust God to help you with?"$t$
   ],
   $t$"Noah did everything just as God commanded him." — Genesis 6:22$t$,
   'Genesis 6:22', 'Coloring & Activity Sheet.pdf', '1.0 MB', true, 0)
on conflict (id) do nothing;

insert into public.events (id, title, month, day, when_label, tag, pastel, is_featured, sort) values
  ('dddddddd-dddd-4ddd-8ddd-000000000001', 'Christmas Kids Celebration', 'DEC', '21', 'Sun, 21 Dec • 09:00 AM • Main Hall', 'Ages 3–12 • Free Entry', 'bg-pastel-yellow', true, 0),
  ('dddddddd-dddd-4ddd-8ddd-000000000002', 'Kids Choir Rehearsal', 'DEC', '18', 'Thu • 04:00 PM • Music Room', 'Primary & Juniors', 'bg-pastel-purple', false, 1),
  ('dddddddd-dddd-4ddd-8ddd-000000000003', 'New Year Blessing Sunday', 'JAN', '4', 'Sun • 09:00 AM • Kids Hall', 'All Classes', 'bg-pastel-mint', false, 2),
  ('dddddddd-dddd-4ddd-8ddd-000000000004', 'Parents & Teachers Coffee', 'JAN', '11', 'Sun • 10:45 AM • Fellowship Lounge', 'Parents Welcome', 'bg-pastel-coral', false, 3)
on conflict (id) do nothing;

insert into public.attendance (kid_id, service_date, status, recorded_by)
select k.id, d.service_date,
       case when d.service_date < '2026-12-14'
             or k.name in ('Amara Putri', 'Bima Pratama', 'Daniel Santoso', 'Elisa Kusuma')
            then 'present' else 'absent' end,
       'Kak Sarah'
from public.kids k
cross join (values
  ('2026-11-23'::date), ('2026-11-30'::date), ('2026-12-07'::date), ('2026-12-14'::date)
) as d (service_date)
on conflict (kid_id, service_date) do nothing;
