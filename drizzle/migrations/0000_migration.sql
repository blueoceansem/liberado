CREATE TABLE public.demo_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  finalidade text NOT NULL,
  volume text NOT NULL,
  nome text NOT NULL,
  empresa text NOT NULL,
  cargo text NOT NULL,
  email text NOT NULL,
  whatsapp text NOT NULL,
  variante text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.demo_requests TO anon, authenticated;
GRANT ALL ON public.demo_requests TO service_role;
ALTER TABLE public.demo_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit demo request" ON public.demo_requests FOR INSERT TO anon, authenticated
WITH CHECK (length(nome) BETWEEN 2 AND 120 AND length(email) BETWEEN 5 AND 200 AND length(empresa) BETWEEN 1 AND 160 AND length(whatsapp) BETWEEN 8 AND 30 AND length(cargo) BETWEEN 1 AND 120);