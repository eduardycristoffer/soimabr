DROP POLICY IF EXISTS "Logados leem o padrão de locação" ON public.rental_defaults;
CREATE POLICY "Usuários ativos leem o padrão de locação" ON public.rental_defaults
FOR SELECT TO authenticated
USING (EXISTS (SELECT 1 FROM public.profiles p WHERE p.user_id = auth.uid() AND p.is_active = true));