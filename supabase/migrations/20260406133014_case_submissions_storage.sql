-- Create case_submissions table for storing form data
CREATE TABLE IF NOT EXISTS public.case_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  pan_number TEXT NOT NULL,
  mobile TEXT NOT NULL,
  date_of_birth DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_case_submissions_pan ON public.case_submissions(pan_number);
CREATE INDEX IF NOT EXISTS idx_case_submissions_created_at ON public.case_submissions(created_at DESC);

-- Enable RLS
ALTER TABLE public.case_submissions ENABLE ROW LEVEL SECURITY;

-- Public insert policy (no login required)
DROP POLICY IF EXISTS "public_insert_case_submissions" ON public.case_submissions;
CREATE POLICY "public_insert_case_submissions"
  ON public.case_submissions
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Public select policy (no login required)
DROP POLICY IF EXISTS "public_select_case_submissions" ON public.case_submissions;
CREATE POLICY "public_select_case_submissions"
  ON public.case_submissions
  FOR SELECT
  TO public
  USING (true);

-- Create storage bucket for case documents
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'case-documents',
  'case-documents',
  true,
  10485760,
  ARRAY['application/pdf', 'image/jpeg', 'image/png', 'image/jpg', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS: allow public uploads
DROP POLICY IF EXISTS "public_upload_case_documents" ON storage.objects;
CREATE POLICY "public_upload_case_documents"
  ON storage.objects
  FOR INSERT
  TO public
  WITH CHECK (bucket_id = 'case-documents');

-- Storage RLS: allow public reads
DROP POLICY IF EXISTS "public_read_case_documents" ON storage.objects;
CREATE POLICY "public_read_case_documents"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'case-documents');
