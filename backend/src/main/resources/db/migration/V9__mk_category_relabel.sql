-- Apply the MK label edits that were made in V1 after it had already been baselined on existing DBs.
UPDATE categories SET name_mk = 'Задачи во дворот' WHERE key = 'yard_work';
UPDATE categories SET name_mk = 'Хемиско чистење'  WHERE key = 'laundry';
