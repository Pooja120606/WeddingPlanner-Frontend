
-- Create app_role enum
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

-- Create profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  full_name TEXT NOT NULL DEFAULT '',
  phone TEXT DEFAULT '',
  avatar_url TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create user_roles table
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL DEFAULT 'user',
  UNIQUE (user_id, role)
);

-- Create vendors table
CREATE TABLE public.vendors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('venues', 'decorators', 'photographers', 'catering')),
  description TEXT DEFAULT '',
  location TEXT NOT NULL DEFAULT '',
  price_min INTEGER NOT NULL DEFAULT 0,
  price_max INTEGER NOT NULL DEFAULT 0,
  rating NUMERIC(2,1) DEFAULT 4.0,
  image_url TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  email TEXT DEFAULT '',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create packages table
CREATE TABLE public.packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  price INTEGER NOT NULL DEFAULT 0,
  inclusions TEXT[] DEFAULT '{}',
  category TEXT NOT NULL DEFAULT 'wedding',
  image_url TEXT DEFAULT '',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create bookings table
CREATE TABLE public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  package_id UUID REFERENCES public.packages(id) ON DELETE SET NULL,
  vendor_id UUID REFERENCES public.vendors(id) ON DELETE SET NULL,
  event_date DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'completed', 'rejected')),
  total_price INTEGER NOT NULL DEFAULT 0,
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create gallery table
CREATE TABLE public.gallery (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url TEXT NOT NULL,
  caption TEXT DEFAULT '',
  category TEXT DEFAULT 'general',
  uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;

-- has_role function (security definer to avoid RLS recursion)
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- Update timestamp trigger
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_vendors_updated_at BEFORE UPDATE ON public.vendors FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_packages_updated_at BEFORE UPDATE ON public.packages FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON public.bookings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Auto-create profile + default user role on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data ->> 'full_name', ''));
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ===== RLS POLICIES =====

-- Profiles: users read/update own, admins read all
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins can view all profiles" ON public.profiles FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete profiles" ON public.profiles FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- User roles: only admins can read/manage
CREATE POLICY "Users can view own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins can view all roles" ON public.user_roles FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can manage roles" ON public.user_roles FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Vendors: all authenticated can read, admins can manage
CREATE POLICY "Anyone can view active vendors" ON public.vendors FOR SELECT TO authenticated USING (is_active = true);
CREATE POLICY "Admins can view all vendors" ON public.vendors FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can manage vendors" ON public.vendors FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Packages: all authenticated can read, admins can manage
CREATE POLICY "Anyone can view active packages" ON public.packages FOR SELECT TO authenticated USING (is_active = true);
CREATE POLICY "Admins can view all packages" ON public.packages FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can manage packages" ON public.packages FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Bookings: users see own, admins see all
CREATE POLICY "Users can view own bookings" ON public.bookings FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can create own bookings" ON public.bookings FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own bookings" ON public.bookings FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage all bookings" ON public.bookings FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Gallery: everyone can view, admins can manage
CREATE POLICY "Anyone can view gallery" ON public.gallery FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can manage gallery" ON public.gallery FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Seed data: vendors
INSERT INTO public.vendors (name, category, description, location, price_min, price_max, rating, image_url) VALUES
('The Grand Palace', 'venues', 'A magnificent palace venue with royal architecture, lush gardens, and capacity for 1000+ guests.', 'Jaipur, Rajasthan', 500000, 2500000, 4.8, 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800'),
('Royal Heritage Resort', 'venues', 'Luxurious heritage resort with traditional Rajasthani décor and modern amenities.', 'Udaipur, Rajasthan', 800000, 3000000, 4.9, 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800'),
('Lakeside Garden Venue', 'venues', 'Beautiful lakeside garden perfect for outdoor ceremonies and receptions.', 'Mumbai, Maharashtra', 300000, 1200000, 4.5, 'https://images.unsplash.com/photo-1510076857177-7470076d4098?w=800'),
('Floral Dreams Decor', 'decorators', 'Specializing in elaborate floral arrangements, mandap decorations, and themed wedding setups.', 'Delhi NCR', 200000, 1500000, 4.7, 'https://images.unsplash.com/photo-1478146059778-26028b07395a?w=800'),
('Majestic Decorations', 'decorators', 'Premium decoration services with royal themes, LED setups, and custom stage designs.', 'Mumbai, Maharashtra', 150000, 800000, 4.6, 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800'),
('Shutter Stories', 'photographers', 'Award-winning wedding photographers capturing candid moments and cinematic videos.', 'Bangalore, Karnataka', 100000, 500000, 4.9, 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800'),
('Divine Clicks', 'photographers', 'Professional pre-wedding and wedding photography with drone coverage.', 'Delhi NCR', 80000, 400000, 4.5, 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800'),
('Royal Feast Catering', 'catering', 'Multi-cuisine catering with live counters, traditional thali service, and custom menus.', 'Hyderabad, Telangana', 800, 2500, 4.8, 'https://images.unsplash.com/photo-1555244162-803834f70033?w=800'),
('Annapurna Caterers', 'catering', 'Authentic vegetarian and non-vegetarian catering with regional specialties.', 'Chennai, Tamil Nadu', 600, 2000, 4.6, 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800');

-- Seed data: packages
INSERT INTO public.packages (name, description, price, inclusions, category, image_url) VALUES
('Royal Celebration', 'The ultimate luxury wedding package with everything you need for a grand celebration.', 2500000, ARRAY['Premium Venue (up to 1000 guests)', 'Royal Mandap Decoration', 'Full Catering (Veg & Non-Veg)', 'Photography & Videography', 'DJ & Entertainment', 'Bridal Makeup', 'Flower Arrangements', 'Valet Parking'], 'wedding', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800'),
('Premium Elegance', 'A premium package with elegant arrangements for a memorable wedding.', 1500000, ARRAY['Venue (up to 500 guests)', 'Elegant Decoration', 'Catering (Veg)', 'Photography', 'Music & Sound', 'Basic Makeup', 'Floral Decor'], 'wedding', 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800'),
('Classic Charm', 'A beautiful classic wedding package that covers all the essentials.', 800000, ARRAY['Venue (up to 300 guests)', 'Standard Decoration', 'Catering (Veg)', 'Photography', 'Sound System'], 'wedding', 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800'),
('Intimate Affair', 'Perfect for small, intimate weddings with close family and friends.', 400000, ARRAY['Boutique Venue (up to 100 guests)', 'Minimal Elegant Decor', 'Catering', 'Photography'], 'wedding', 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=800');
