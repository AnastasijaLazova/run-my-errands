-- Cash-on-handoff reimbursables: some errands require the Giver to pay for items/bills on the
-- Requester's behalf (groceries, pharmacy, the bill itself, laundry fee, cooking ingredients).
-- The platform's simulated payment still covers only the favor fee; the item cost is paid in
-- cash at the meet. We flag the relevant categories and let the Requester hint an amount.
ALTER TABLE categories ADD COLUMN expenses_expected BOOLEAN NOT NULL DEFAULT FALSE;

UPDATE categories SET expenses_expected = TRUE
 WHERE key IN ('shopping', 'bill_payment', 'pharmacy');

ALTER TABLE favors ADD COLUMN estimated_expenses NUMERIC(10,2);
