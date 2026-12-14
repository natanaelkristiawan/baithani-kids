alter table public.events
  add column description text,
  add column location text,
  add column time_label text;

update public.events
set description = case title
      when 'Christmas Kids Celebration' then 'A morning of songs, games, and the Christmas story for kids ages 3–12. Bring your friends and celebrate together.'
      when 'Kids Choir Rehearsal' then 'Kids choir practice for the Christmas service, open to Primary and Juniors.'
      when 'New Year Blessing Sunday' then 'Start the year with a short blessing service for kids and parents.'
      when 'Parents & Teachers Coffee' then 'Parents and teachers catch up over coffee while the kids play.'
    end,
    location = case title
      when 'Christmas Kids Celebration' then 'Main Hall'
      when 'Kids Choir Rehearsal' then 'Music Room'
      when 'New Year Blessing Sunday' then 'Kids Hall'
      when 'Parents & Teachers Coffee' then 'Fellowship Lounge'
    end,
    time_label = case title
      when 'Christmas Kids Celebration' then '09:00 AM'
      when 'Kids Choir Rehearsal' then '04:00 PM'
      when 'New Year Blessing Sunday' then '09:00 AM'
      when 'Parents & Teachers Coffee' then '10:45 AM'
    end;
