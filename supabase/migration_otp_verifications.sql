CREATE TABLE IF NOT EXISTS public.otp_verifications (
  mobile TEXT PRIMARY KEY,
  otp TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL
);

ALTER TABLE public.otp_verifications ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.otp_verifications FROM anon, authenticated;
GRANT ALL ON TABLE public.otp_verifications TO service_role;
