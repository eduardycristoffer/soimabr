import { describe, it, expect } from "vitest";
import { fetchIssuerCompany, issuerSlugFor } from "../../supabase/functions/generate-pdf/issuer";

// A ordem da lista imita a do banco hoje: a Dacrom é "a primeira" e a SOIMA Brasil, a última.
const ROWS = [
  { slug: "dacrom", company_name: "Dacrom", created_at: "2026-07-21" },
  { slug: "soima-locacoes", company_name: "Soima Locações", created_at: "2026-07-21" },
  { slug: "soima-industria", company_name: "SOIMA Brasil", created_at: "2026-02-10" },
];

function fakeSupabase(rows: typeof ROWS) {
  return {
    from: () => {
      let result = [...rows];
      const q: any = {
        select: () => q,
        eq: (_col: string, slug: string) => ((result = result.filter((r) => r.slug === slug)), q),
        order: () => ((result = result.sort((a, b) => a.created_at.localeCompare(b.created_at))), q),
        limit: (n: number) => ((result = result.slice(0, n)), q),
        maybeSingle: async () => ({ data: result[0] ?? null }),
      };
      return q;
    },
  };
}

const company = async (quote: any, rows = ROWS) => (await fetchIssuerCompany(fakeSupabase(rows), quote))?.slug;

describe("empresa que emite o PDF", () => {
  it("proposta de venda sai pela SOIMA Brasil, mesmo com a Dacrom em primeiro na tabela", async () => {
    expect(await company({ quote_type: "venda", service_data: null })).toBe("soima-industria");
  });

  it("locação antiga (sem quadro de preços) também sai pela SOIMA Brasil", async () => {
    expect(await company({ quote_type: "locacao", service_data: null })).toBe("soima-industria");
  });

  it("serviço e locação detalhada respeitam a empresa escolhida na proposta", async () => {
    expect(await company({ quote_type: "servico", service_data: { company_slug: "soima-locacoes" } })).toBe("soima-locacoes");
    expect(await company({ quote_type: "locacao", service_data: { kind: "locacao", company_slug: "dacrom" } })).toBe("dacrom");
  });

  it("sem escolha, serviço continua saindo pela Dacrom", () => {
    expect(issuerSlugFor({ quote_type: "servico", service_data: {} })).toBe("dacrom");
  });

  it("empresa escolhida que não existe mais cai na SOIMA Brasil", async () => {
    expect(await company({ quote_type: "servico", service_data: { company_slug: "apagada" } })).toBe("soima-industria");
  });

  it("sem nenhum dos cadastros esperados, usa a empresa mais antiga", async () => {
    const outras = [
      { slug: "b", company_name: "B", created_at: "2026-05-01" },
      { slug: "a", company_name: "A", created_at: "2026-01-01" },
    ];
    expect(await company({ quote_type: "venda" }, outras)).toBe("a");
  });
});
