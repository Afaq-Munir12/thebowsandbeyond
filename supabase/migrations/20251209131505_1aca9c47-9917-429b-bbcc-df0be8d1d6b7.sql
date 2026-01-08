-- Add access_token column for secure guest order access
ALTER TABLE public.orders ADD COLUMN access_token uuid DEFAULT gen_random_uuid();

-- Create index for faster token lookups
CREATE INDEX idx_orders_access_token ON public.orders(access_token);

-- Update RLS policy for orders to require token for guest access
DROP POLICY IF EXISTS "Users can view own orders or admins view all" ON public.orders;

CREATE POLICY "Users can view own orders or admins view all" 
ON public.orders 
FOR SELECT 
USING (
  (user_id = auth.uid()) 
  OR has_role(auth.uid(), 'admin'::app_role)
);

-- Update RLS policy for order_items
DROP POLICY IF EXISTS "Users can view own order items or admins view all" ON public.order_items;

CREATE POLICY "Users can view own order items or admins view all" 
ON public.order_items 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM orders 
    WHERE orders.id = order_items.order_id 
    AND (
      orders.user_id = auth.uid() 
      OR has_role(auth.uid(), 'admin'::app_role)
    )
  )
);