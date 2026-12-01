-- Narrow reimbursable-expenses to the 3 categories that truly front the Requester's money:
-- shopping, bill payment and pharmacy. Home cooking (ingredients) and laundry (fee) are small
-- enough that the Requester just pays the agreed favor price.
UPDATE categories SET expenses_expected = FALSE
 WHERE key IN ('home_cooking', 'laundry');
