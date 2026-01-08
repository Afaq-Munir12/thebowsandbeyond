-- Create RPC to create an order + items in a single transaction (supports guest checkout)
CREATE OR REPLACE FUNCTION public.create_order_with_items(
  _customer_name text,
  _email text,
  _phone text,
  _address text,
  _city text,
  _total_price numeric,
  _items jsonb,
  _user_id uuid DEFAULT NULL
)
RETURNS TABLE(order_id uuid, access_token uuid)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_order_id uuid;
  v_access_token uuid;
  v_item_count int;
BEGIN
  -- Basic server-side validation (defense-in-depth)
  IF _customer_name IS NULL OR btrim(_customer_name) = '' THEN
    RAISE EXCEPTION 'customer_name_required';
  END IF;
  IF length(_customer_name) > 120 THEN
    RAISE EXCEPTION 'customer_name_too_long';
  END IF;

  IF _email IS NULL OR btrim(_email) = '' THEN
    RAISE EXCEPTION 'email_required';
  END IF;
  IF length(_email) > 255 THEN
    RAISE EXCEPTION 'email_too_long';
  END IF;

  IF _phone IS NULL OR btrim(_phone) = '' THEN
    RAISE EXCEPTION 'phone_required';
  END IF;
  IF length(_phone) > 30 THEN
    RAISE EXCEPTION 'phone_too_long';
  END IF;

  IF _address IS NULL OR btrim(_address) = '' THEN
    RAISE EXCEPTION 'address_required';
  END IF;
  IF length(_address) > 300 THEN
    RAISE EXCEPTION 'address_too_long';
  END IF;

  IF _city IS NULL OR btrim(_city) = '' THEN
    RAISE EXCEPTION 'city_required';
  END IF;
  IF length(_city) > 120 THEN
    RAISE EXCEPTION 'city_too_long';
  END IF;

  IF _total_price IS NULL OR _total_price < 0 THEN
    RAISE EXCEPTION 'invalid_total_price';
  END IF;

  IF _items IS NULL OR jsonb_typeof(_items) <> 'array' THEN
    RAISE EXCEPTION 'items_must_be_array';
  END IF;

  SELECT jsonb_array_length(_items) INTO v_item_count;
  IF v_item_count IS NULL OR v_item_count = 0 THEN
    RAISE EXCEPTION 'cart_empty';
  END IF;

  INSERT INTO public.orders (
    customer_name,
    email,
    phone,
    address,
    city,
    total_price,
    status,
    user_id
  )
  VALUES (
    btrim(_customer_name),
    lower(btrim(_email)),
    btrim(_phone),
    btrim(_address),
    btrim(_city),
    _total_price,
    'pending',
    _user_id
  )
  RETURNING id, access_token INTO v_order_id, v_access_token;

  INSERT INTO public.order_items (order_id, product_name, product_image, price, quantity)
  SELECT
    v_order_id,
    i.product_name,
    i.product_image,
    i.price,
    i.quantity
  FROM jsonb_to_recordset(_items) AS i(
    product_name text,
    product_image text,
    price numeric,
    quantity int
  );

  RETURN QUERY SELECT v_order_id, v_access_token;
END;
$$;

-- Allow calling the function from the API
GRANT EXECUTE ON FUNCTION public.create_order_with_items(text, text, text, text, text, numeric, jsonb, uuid) TO anon, authenticated;