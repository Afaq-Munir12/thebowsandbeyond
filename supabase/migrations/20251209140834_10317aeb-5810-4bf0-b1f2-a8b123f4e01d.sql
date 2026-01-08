-- Drop the existing SELECT policy
DROP POLICY IF EXISTS "Users can view own orders or admins view all" ON public.orders;

-- Create updated policy that includes guest order access via token
CREATE POLICY "Users can view own orders or admins view all or guests by token" 
ON public.orders 
FOR SELECT 
USING (
  (user_id = auth.uid()) 
  OR has_role(auth.uid(), 'admin'::app_role)
  OR (user_id IS NULL AND access_token = NULLIF(current_setting('app.current_access_token', true), '')::uuid)
);