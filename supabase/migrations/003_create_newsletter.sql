-- Create newsletter table
CREATE TABLE newsletter (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  subscribed BOOLEAN DEFAULT true,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  unsubscribed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_newsletter_email ON newsletter(email);
CREATE INDEX idx_newsletter_subscribed ON newsletter(subscribed);

-- Enable RLS
ALTER TABLE newsletter ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Enable read access for authenticated users" ON newsletter FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Enable insert for all users" ON newsletter FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for authenticated users" ON newsletter FOR UPDATE USING (auth.role() = 'authenticated');
