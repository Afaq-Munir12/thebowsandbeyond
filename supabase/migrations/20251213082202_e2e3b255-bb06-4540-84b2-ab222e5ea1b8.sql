-- Add token expiration column with 30-day default from creation
ALTER TABLE public.orders 
ADD COLUMN access_token_expires_at TIMESTAMP WITH TIME ZONE DEFAULT (now() + INTERVAL '30 days');

-- Update existing orders to have expiration 30 days from creation
UPDATE public.orders 
SET access_token_expires_at = created_at + INTERVAL '30 days'
WHERE access_token_expires_at IS NULL;

-- Make the column NOT NULL after setting defaults
ALTER TABLE public.orders 
ALTER COLUMN access_token_expires_at SET NOT NULL;

-- Drop and recreate the SELECT policy to include expiration check
DROP POLICY IF EXISTS "Users can view own orders or admins view all or guests by token" ON public.orders;

CREATE POLICY "Users can view own orders or admins view all or guests by token" 
ON public.orders 
FOR SELECT 
USING (
  (user_id = auth.uid()) 
  OR has_role(auth.uid(), 'admin'::app_role)
  OR (
    user_id IS NULL 
    AND access_token = NULLIF(current_setting('app.current_access_token', true), '')::uuid
    AND access_token_expires_at > now()
  )
);