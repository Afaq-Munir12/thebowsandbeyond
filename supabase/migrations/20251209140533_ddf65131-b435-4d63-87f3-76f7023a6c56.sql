-- Create a SECURITY DEFINER function to allow guest order access via token
CREATE OR REPLACE FUNCTION public.get_order_by_token(order_token uuid)
RETURNS SETOF orders
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT * FROM orders WHERE access_token = order_token AND user_id IS NULL;
$$;

-- Create a function to get order items by token
CREATE OR REPLACE FUNCTION public.get_order_items_by_token(order_token uuid)
RETURNS SETOF order_items
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT oi.* FROM order_items oi
  INNER JOIN orders o ON o.id = oi.order_id
  WHERE o.access_token = order_token AND o.user_id IS NULL;
$$;