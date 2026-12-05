/**
 * Qual empresa sai no cabeçalho e no rodapé do PDF de cada proposta.
 *
 * Há mais de uma empresa cadastrada em company_settings, então nunca se pega "a primeira da tabela":
 * essa ordem muda quando um cadastro é salvo, e a proposta de venda chegou a sair com o nome da Dacrom.
 */

/** Venda, locação antiga e qualquer caso sem escolha: SOIMA Brasil (indústria). */
export const DEFAULT_ISSUER_SLUG = "soima-industria";

export function issuerSlugFor(quote: { quote_type?: string | null; service_data?: any }): string {
  // Proposta de serviço e locação com quadro de preços têm a empresa escolhida na própria proposta
  const choosesIssuer =
    quote.quote_type === "servico" || (quote.quote_type === "locacao" && quote.service_data?.kind === "locacao");
  return choosesIssuer ? quote.service_data?.company_slug || "dacrom" : DEFAULT_ISSUER_SLUG;
}

export async function fetchIssuerCompany(supabase: any, quote: { quote_type?: string | null; service_data?: any }) {
  const bySlug = async (slug: string) =>
    (await supabase.from("company_settings").select("*").eq("slug", slug).maybeSingle()).data;

  const chosen = await bySlug(issuerSlugFor(quote));
  if (chosen) return chosen;
  const fallback = await bySlug(DEFAULT_ISSUER_SLUG);
  if (fallback) return fallback;
  // sem nenhum dos dois cadastros: a empresa mais antiga (ordem definida)
  const { data } = await supabase
    .from("company_settings")
    .select("*")
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();
  return data;
}
