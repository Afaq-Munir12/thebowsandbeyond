-- Drop existing restrictive policies
DROP POLICY IF EXISTS "Anyone can create orders" ON public.orders;
DROP POLICY IF EXISTS "Anyone can create order items" ON public.order_items;

-- Create PERMISSIVE INSERT policies (explicitly stated)
CREATE POLICY "Anyone can create orders" 
ON public.orders 
AS PERMISSIVE
FOR INSERT 
TO public
WITH CHECK (true);

CREATE POLICY "Anyone can create order items" 
ON public.order_items 
AS PERMISSIVE
FOR INSERT 
TO public
WITH CHECK (true);