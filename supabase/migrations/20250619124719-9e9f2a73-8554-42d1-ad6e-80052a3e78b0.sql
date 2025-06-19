
-- Create a table for properties that all admins can access
CREATE TABLE IF NOT EXISTS public.properties (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('RENT', 'SALE', 'PURCHASE')),
  rooms INTEGER NOT NULL DEFAULT 1,
  price NUMERIC NOT NULL DEFAULT 0,
  location TEXT,
  details TEXT,
  status TEXT NOT NULL DEFAULT 'AVAILABLE' CHECK (status IN ('AVAILABLE', 'RENTED', 'SOLD')),
  is_available BOOLEAN NOT NULL DEFAULT true,
  owner_name TEXT,
  owner_contact TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;

-- Create policy that allows all authenticated users to view all properties
CREATE POLICY "Authenticated users can view all properties" 
  ON public.properties 
  FOR SELECT 
  TO authenticated
  USING (true);

-- Create policy that allows authenticated users to insert properties
CREATE POLICY "Authenticated users can create properties" 
  ON public.properties 
  FOR INSERT 
  TO authenticated
  WITH CHECK (true);

-- Create policy that allows authenticated users to update properties
CREATE POLICY "Authenticated users can update properties" 
  ON public.properties 
  FOR UPDATE 
  TO authenticated
  USING (true);

-- Create policy that allows authenticated users to delete properties
CREATE POLICY "Authenticated users can delete properties" 
  ON public.properties 
  FOR DELETE 
  TO authenticated
  USING (true);
