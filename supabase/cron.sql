-- Run every minute (This is a representation of the logic, usually handled via pg_cron or similar)
-- DELETE FROM cart_locks WHERE lock_expires < NOW() AND status = 'active';
-- UPDATE products p SET stock = stock + cl.qty 
-- FROM (SELECT product_id, sum(qty) as qty FROM cart_locks WHERE lock_expires < NOW() AND status = 'active' GROUP BY product_id) cl 
-- WHERE p.id = cl.product_id;
-- UPDATE cart_locks SET status = 'expired' WHERE lock_expires < NOW() AND status = 'active';

-- Note: In a real Supabase environment, you'd use pg_cron or a Edge Function to run this.
