import { createClient } from "npm:@supabase/supabase-js@2";
import { addCoverPage } from "./cover.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// ── Translation dictionary ──────────────────────────────────────────────
interface Translations {
  title: string;
  date: string;
  validity: string;
  status_finalized: string;
  status_draft: string;
  status_cancelled: string;
  client: string;
  razao_social: string;
  tipo: string;
  nacional: string;
  internacional: string;
  email: string;
  telefone: string;
  cidade_uf: string;
  pais: string;
  project: string;
  name: string;
  location: string;
  crane_specs: string;
  jib: string;
  tower_height: string;
  max_load: string;
  tip_load: string;
  working_height: string;
  items_section: string;
  code: string;
  description: string;
  qty: string;
  total: string;
  unit_intl_brl: string;
  total_brl: string;
  est_usd: string;
  no_items: string;
  subtotal: string;
  subtotal_brl: string;
  subtotal_est_usd: string;
  discount: string;
  total_brl_label: string;
  total_est_usd: string;
  conditions: string;
  currency_label: string;
  validity_label: string;
  days: string;
  delivery: string;
  payment: string;
  freight: string;
  notes: string;
  generated_on: string;
  by: string;
  usd_disclaimer: string;
  usd_rate_used: string;
  updated_on: string;
  cat_grua: string;
  cat_configuracao: string;
  cat_torre: string;
  cat_tramo: string;
  cat_chassis: string;
  cat_acessorio: string;
  scope_title: string;
  scope_type: string;
  scope_jib_length: string;
  scope_tower_height: string;
  scope_working_height: string;
  scope_tip_load: string;
  scope_max_load: string;
  scope_vel_elevation: string;
  scope_vel_rotation: string;
  scope_vel_translation: string;
  panel_title: string;
  panel_voltage_label: string;
  panel_motor_item: string;
  panel_motor_spec: string;
  panel_motor_velocity: string;
  panel_motor_power: string;
  panel_motor_max_capacity: string;
  panel_motor_elevation: string;
  panel_motor_translation: string;
  panel_motor_rotation: string;
  warranty_title: string;
  warranty_intro: string;
  warranty_certificate: string;
  warranty_delivery: string;
  warranty_maintenance: string;
  warranty_norms: string;
  warranty_years_text: string;
  warranty_not_included: string;
  warranty_year_singular: string;
  warranty_year_plural: string;
  warranty_structural: string;
  warranty_components: string;
  // Rental-specific
  rental_title: string;
  rental_work_site: string;
  rental_work_type_label: string;
  rental_height_needed: string;
  rental_jib_needed: string;
  rental_max_weight_label: string;
  rental_duration: string;
  rental_start_date: string;
  rental_terrain: string;
  rental_foundation: string;
  rental_yes: string;
  rental_no: string;
  rental_selected_crane: string;
  rental_cost_breakdown: string;
  rental_monthly_value: string;
  rental_months: string;
  rental_monthly_subtotal: string;
  rental_mobilization: string;
  rental_demobilization: string;
  rental_freight_cost: string;
  rental_assembly: string;
  rental_disassembly: string;
  rental_additional_costs: string;
  rental_subtotal_general: string;
  rental_tax: string;
  rental_total: string;
  rental_included_services: string;
  rental_operator: string;
  rental_maintenance: string;
  rental_insurance: string;
  rental_tech_assistance: string;
  rental_work_residential: string;
  rental_work_commercial: string;
  rental_work_industrial: string;
  rental_terrain_flat: string;
  rental_terrain_sloped: string;
  rental_terrain_difficult: string;
}

const translations: Record<string, Translations> = {
  "pt-BR": {
    title: "Proposta Comercial",
    date: "Data",
    validity: "Validade",
    status_finalized: "Finalizado",
    status_draft: "Rascunho",
    status_cancelled: "Cancelado",
    client: "Cliente",
    razao_social: "Razão Social",
    tipo: "Tipo",
    nacional: "Nacional",
    internacional: "Internacional",
    email: "Email",
    telefone: "Telefone",
    cidade_uf: "Cidade/UF",
    pais: "País",
    project: "Projeto",
    name: "Nome",
    location: "Local",
    crane_specs: "Partes Consideradas para a Cotação",
    jib: "Lança",
    tower_height: "Altura da torre",
    max_load: "Carga Máxima",
    tip_load: "Carga na ponta",
    working_height: "Altura de Trabalho",
    items_section: "Itens da Proposta",
    code: "Código",
    description: "Descrição",
    qty: "Qtd",
    total: "Total",
    unit_intl_brl: "Unit. Intl. (BRL)",
    total_brl: "Total (BRL)",
    est_usd: "Est. (USD)",
    no_items: "Nenhum item",
    subtotal: "Subtotal",
    subtotal_brl: "Subtotal (BRL)",
    subtotal_est_usd: "Subtotal estimado (USD)",
    discount: "Desconto",
    total_brl_label: "Total (BRL)",
    total_est_usd: "Total estimado (USD)",
    conditions: "Condições Comerciais",
    currency_label: "Moeda",
    validity_label: "Validade",
    days: "dias",
    delivery: "Prazo de Entrega",
    payment: "Pagamento",
    freight: "Frete",
    notes: "Observações",
    generated_on: "Documento gerado em",
    by: "por",
    usd_disclaimer: "Valores em USD são estimados com base na cotação do dia e podem variar no momento do pagamento.",
    usd_rate_used: "Cotação USD/BRL utilizada",
    updated_on: "atualizada em",
    cat_grua: "Grua",
    cat_configuracao: "Configuração",
    cat_torre: "Torre",
    cat_tramo: "Tramo",
    cat_chassis: "Chassis",
    cat_acessorio: "Acessório",
    scope_title: "ESCOPO DO FORNECIMENTO",
    scope_type: "Tipo",
    scope_jib_length: "Comprimento da lança",
    scope_tower_height: "Altura da torre da grua total",
    scope_working_height: "Altura de elevação / altura de trabalho",
    scope_tip_load: "Carga à ponta",
    scope_max_load: "Carga máxima absoluta",
    scope_vel_elevation: "Velocidade de distribuição",
    scope_vel_rotation: "Velocidade de rotação",
    scope_vel_translation: "Velocidade de translação",
    panel_title: "ITENS INTEGRANTES DA GRUA",
    panel_voltage_label: "Tensão de alimentação",
    panel_motor_item: "Item",
    panel_motor_spec: "Especificação",
    panel_motor_velocity: "Velocidade",
    panel_motor_power: "Potência",
    panel_motor_max_capacity: "Capacidade máxima",
    panel_motor_elevation: "Elevação",
    panel_motor_translation: "Distribuição",
    panel_motor_rotation: "Rotação",
    warranty_title: "GARANTIA",
    warranty_intro: "A SOIMA Brasil Equipamentos garante os equipamentos fornecidos conforme as condições abaixo, a partir da data de entrega técnica:",
    warranty_certificate: "Certificado de garantia com os seguintes prazos:",
    warranty_delivery: "Entrega técnica com testes e laudo técnico de conformidade",
    warranty_maintenance: "Plano de manutenção preventiva recomendado",
    warranty_norms: "Normas aplicadas: F.E.M. 1.001-A3 – NBR 8400-1:2019 - NBR 8800:2008 - NBR 16147:2021 - NBR 10084:2020 - NBR 8681 – NBR ISO 13.849-2 – 02/2019 – NR 12 – NR 18",
    warranty_years_text: "anos",
    warranty_not_included: "Garantia não inclusa nesta proposta",
    warranty_year_singular: "ano",
    warranty_year_plural: "anos",
    warranty_structural: "no estrutural",
    warranty_components: "nos componentes elétricos, motores e mecânicos",
    rental_title: "Proposta de Locação",
    rental_work_site: "DADOS DA OBRA",
    rental_work_type_label: "Tipo de obra",
    rental_height_needed: "Altura necessária",
    rental_jib_needed: "Lança necessária",
    rental_max_weight_label: "Peso máximo a içar",
    rental_duration: "Duração da locação",
    rental_start_date: "Início previsto",
    rental_terrain: "Condição do terreno",
    rental_foundation: "Fundação especial",
    rental_yes: "Sim",
    rental_no: "Não",
    rental_selected_crane: "EQUIPAMENTO SELECIONADO",
    rental_cost_breakdown: "DETALHAMENTO DE CUSTOS",
    rental_monthly_value: "Valor mensal",
    rental_months: "meses",
    rental_monthly_subtotal: "Subtotal locação",
    rental_mobilization: "Mobilização",
    rental_demobilization: "Desmobilização",
    rental_freight_cost: "Frete",
    rental_assembly: "Montagem",
    rental_disassembly: "Desmontagem",
    rental_additional_costs: "Custos adicionais",
    rental_subtotal_general: "Subtotal geral",
    rental_tax: "Impostos",
    rental_total: "TOTAL",
    rental_included_services: "SERVIÇOS INCLUSOS",
    rental_operator: "Operador incluso",
    rental_maintenance: "Manutenção inclusa",
    rental_insurance: "Seguro incluso",
    rental_tech_assistance: "Assistência técnica",
    rental_work_residential: "Residencial",
    rental_work_commercial: "Comercial",
    rental_work_industrial: "Industrial",
    rental_terrain_flat: "Plano",
    rental_terrain_sloped: "Inclinado",
    rental_terrain_difficult: "Difícil acesso",
  },
  en: {
    title: "Commercial Proposal",
    date: "Date",
    validity: "Validity",
    status_finalized: "Finalized",
    status_draft: "Draft",
    status_cancelled: "Cancelled",
    client: "Client",
    razao_social: "Company Name",
    tipo: "Type",
    nacional: "National",
    internacional: "International",
    email: "Email",
    telefone: "Phone",
    cidade_uf: "City/State",
    pais: "Country",
    project: "Project",
    name: "Name",
    location: "Location",
    crane_specs: "Parts Considered for Quotation",
    jib: "Jib",
    tower_height: "Tower Height",
    max_load: "Max Load",
    tip_load: "Tip Load",
    working_height: "Working Height",
    items_section: "Proposal Items",
    code: "Code",
    description: "Description",
    qty: "Qty",
    total: "Total",
    unit_intl_brl: "Unit Intl. (BRL)",
    total_brl: "Total (BRL)",
    est_usd: "Est. (USD)",
    no_items: "No items",
    subtotal: "Subtotal",
    subtotal_brl: "Subtotal (BRL)",
    subtotal_est_usd: "Estimated Subtotal (USD)",
    discount: "Discount",
    total_brl_label: "Total (BRL)",
    total_est_usd: "Estimated Total (USD)",
    conditions: "Commercial Conditions",
    currency_label: "Currency",
    validity_label: "Validity",
    days: "days",
    delivery: "Delivery Time",
    payment: "Payment",
    freight: "Freight",
    notes: "Notes",
    generated_on: "Document generated on",
    by: "by",
    usd_disclaimer: "USD values are estimated based on the exchange rate of the day and may vary at the time of payment.",
    usd_rate_used: "USD/BRL exchange rate used",
    updated_on: "updated on",
    cat_grua: "Crane",
    cat_configuracao: "Configuration",
    cat_torre: "Tower",
    cat_tramo: "Tower Section",
    cat_chassis: "Chassis",
    cat_acessorio: "Accessory",
    scope_title: "SUPPLY SCOPE",
    scope_type: "Type",
    scope_jib_length: "Jib length",
    scope_tower_height: "Total tower height",
    scope_working_height: "Working height",
    scope_tip_load: "Tip load",
    scope_max_load: "Maximum absolute load",
    scope_vel_elevation: "Distribution speed",
    scope_vel_rotation: "Slewing speed",
    scope_vel_translation: "Trolley speed",
    panel_title: "CRANE COMPONENTS",
    panel_voltage_label: "Supply voltage",
    panel_motor_item: "Item",
    panel_motor_spec: "Specification",
    panel_motor_velocity: "Speed",
    panel_motor_power: "Power",
    panel_motor_max_capacity: "Max capacity",
    panel_motor_elevation: "Hoisting",
    panel_motor_translation: "Trolley travel",
    panel_motor_rotation: "Slewing",
    warranty_title: "WARRANTY",
    warranty_intro: "SOIMA Brasil Equipamentos warrants the supplied equipment under the conditions below, from the date of technical delivery:",
    warranty_certificate: "Warranty certificate with the following terms:",
    warranty_delivery: "Technical delivery with tests and compliance report",
    warranty_maintenance: "Recommended preventive maintenance plan",
    warranty_norms: "Applied standards: F.E.M. 1.001-A3 – NBR 8400-1:2019 - NBR 8800:2008 - NBR 16147:2021 - NBR 10084:2020 - NBR 8681 – NBR ISO 13.849-2 – 02/2019 – NR 12 – NR 18",
    warranty_years_text: "years",
    warranty_not_included: "Warranty not included in this proposal",
    warranty_year_singular: "year",
    warranty_year_plural: "years",
    warranty_structural: "on structural",
    warranty_components: "on electrical components, motors and mechanical parts",
    rental_title: "Rental Proposal",
    rental_work_site: "WORK SITE DATA",
    rental_work_type_label: "Work type",
    rental_height_needed: "Required height",
    rental_jib_needed: "Required jib",
    rental_max_weight_label: "Max weight to lift",
    rental_duration: "Rental duration",
    rental_start_date: "Expected start",
    rental_terrain: "Terrain condition",
    rental_foundation: "Special foundation",
    rental_yes: "Yes",
    rental_no: "No",
    rental_selected_crane: "SELECTED EQUIPMENT",
    rental_cost_breakdown: "COST BREAKDOWN",
    rental_monthly_value: "Monthly value",
    rental_months: "months",
    rental_monthly_subtotal: "Rental subtotal",
    rental_mobilization: "Mobilization",
    rental_demobilization: "Demobilization",
    rental_freight_cost: "Freight",
    rental_assembly: "Assembly",
    rental_disassembly: "Disassembly",
    rental_additional_costs: "Additional costs",
    rental_subtotal_general: "General subtotal",
    rental_tax: "Taxes",
    rental_total: "TOTAL",
    rental_included_services: "INCLUDED SERVICES",
    rental_operator: "Operator included",
    rental_maintenance: "Maintenance included",
    rental_insurance: "Insurance included",
    rental_tech_assistance: "Technical assistance",
    rental_work_residential: "Residential",
    rental_work_commercial: "Commercial",
    rental_work_industrial: "Industrial",
    rental_terrain_flat: "Flat",
    rental_terrain_sloped: "Sloped",
    rental_terrain_difficult: "Difficult access",
  },
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Não autenticado" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Validate user
    const userClient = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } }
    );
    const { data: { user }, error: authError } = await userClient.auth.getUser();
    if (authError || !user) {
      return new Response(JSON.stringify({ error: "Não autorizado" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { quoteId, format } = await req.json();
    if (!quoteId) {
      return new Response(JSON.stringify({ error: "quoteId obrigatório" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Fetch quote with relations
    const { data: quote, error: quoteError } = await supabase
      .from("quotes")
      .select("*, clients(*)")
      .eq("id", quoteId)
      .single();

    if (quoteError || !quote) {
      return new Response(JSON.stringify({ error: "Proposta não encontrada" }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Fetch items
    const { data: items } = await supabase
      .from("quote_items")
      .select("*")
      .eq("quote_id", quoteId)
      .order("order_index");

    // Fetch revision log (same source as the app's "rev. N" badge / save history)
    const { data: versions } = await supabase
      .from("quote_versions")
      .select("version_number, edited_by, edited_at")
      .eq("quote_id", quoteId)
      .order("version_number", { ascending: false });
    const editorIds = [...new Set((versions || []).map((v: any) => v.edited_by).filter(Boolean))];
    let editorsMap: Record<string, string> = {};
    if (editorIds.length > 0) {
      const { data: editors } = await supabase.from("profiles").select("user_id, name").in("user_id", editorIds);
      editorsMap = Object.fromEntries((editors || []).map((p: any) => [p.user_id, p.name]));
    }
    (quote as any).__revisions = (versions || []).map((v: any) => ({
      version_number: v.version_number,
      edited_at: v.edited_at,
      editor: editorsMap[v.edited_by] || "-",
    }));
    (quote as any).__revision_number = (versions || []).length;
    // Validade: cada revisão salva renova o prazo (conta a partir da última revisão); sem revisão, conta da criação.
    (quote as any).__validity_base = (versions && versions[0]?.edited_at) || quote.created_at;

    // Fetch creator profile
    const { data: creator } = await supabase
      .from("profiles")
      .select("name, email")
      .eq("user_id", quote.created_by)
      .single();

    // Fetch company settings
    let { data: company } = await supabase
      .from("company_settings")
      .select("*")
      .limit(1)
      .single();

    // Proposta de serviço e proposta de locação detalhada (quadro de preços): saem pela empresa escolhida
    // na proposta (padrão: Dacrom). Venda e locação antiga continuam usando a empresa de sempre.
    const isService = quote.quote_type === "servico";
    const isRentalDetailed = quote.quote_type === "locacao" && (quote as any).service_data?.kind === "locacao";
    if (isService || isRentalDetailed) {
      const issuerSlug = (quote as any).service_data?.company_slug || "dacrom";
      const { data: issuer } = await supabase
        .from("company_settings")
        .select("*")
        .eq("slug", issuerSlug)
        .maybeSingle();
      if (issuer) company = issuer;
    }

    // Fetch products for tech descriptions (full data for defaults)
    const productIds = (items || []).map((i: any) => i.product_id).filter(Boolean);
    let productsMap: Record<string, any> = {};
    if (productIds.length > 0) {
      const { data: products } = await supabase
        .from("products")
        .select("*")
        .in("id", productIds);
      if (products) {
        for (const p of products) {
          productsMap[p.id] = p;
        }
      }
    }

    // Fetch quote panel items
    const { data: quotePanelItems } = await supabase
      .from("quote_panel_items")
      .select("*")
      .eq("quote_id", quoteId)
      .order("order_index");

    // If no panel items on quote, try loading defaults from the grua product
    const gruaItem = (items || []).find((i: any) => i.product_category === "grua");
    let defaultPanelItems: any[] = [];
    if ((!quotePanelItems || quotePanelItems.length === 0) && gruaItem?.product_id) {
      const { data: dpi } = await supabase
        .from("default_panel_items")
        .select("*")
        .eq("product_id", gruaItem.product_id)
        .order("order_index");
      defaultPanelItems = dpi || [];
    }

    // Resolve language
    const lang = quote.language || "pt-BR";
    const t = translations[lang] || translations["pt-BR"];

    // Generate HTML for the PDF — branch by quote type
    const isRental = quote.quote_type === "locacao";
    const html = isService
      ? generateServiceHTML(quote, items || [], creator, company, { forPdf: format === "pdf" })
      : isRentalDetailed
      ? generateRentalProposalHTML(quote, items || [], creator, company, { forPdf: format === "pdf" })
      : isRental
      ? generateRentalHTML(quote, items || [], creator, company, productsMap, t, lang)
      : generateQuoteHTML(quote, items || [], creator, company, productsMap, t, lang, quotePanelItems || [], defaultPanelItems);

    // format: "pdf" → devolve o arquivo PDF pronto (download e anexo de e-mail).
    // Sem "format", mantém o comportamento de sempre: devolve o HTML para o app imprimir.
    if (format === "pdf") {
      const pdfshiftKey = Deno.env.get("PDFSHIFT_API_KEY");
      if (!pdfshiftKey) {
        return new Response(JSON.stringify({ error: "PDFSHIFT_API_KEY não configurada" }), {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const pdfRes = await fetch("https://api.pdfshift.io/v3/convert/pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Basic " + btoa("api:" + pdfshiftKey),
        },
        // O HTML foi feito para impressão (@page A4 sem margem, páginas de 210x297mm,
        // barra de impressão escondida em @media print): por isso use_print e margem zero.
        body: JSON.stringify(
          isService || isRentalDetailed
            ? {
                source: html, format: "A4", margin: "18mm 15mm 22mm 15mm", use_print: true, sandbox: false,
                footer: { source: serviceFooterHtml(company), spacing: "6mm" },
              }
            : { source: html, format: "A4", margin: "0mm", use_print: true, sandbox: false },
        ),
      });
      if (!pdfRes.ok) {
        const errText = await pdfRes.text();
        console.error("PDFShift error:", pdfRes.status, errText);
        return new Response(JSON.stringify({ error: "Falha na geração do PDF", details: errText }), {
          status: 502,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      let bytes = new Uint8Array(await pdfRes.arrayBuffer());
      if (isRentalDetailed && rpIsSoima(company)) {
        // Se a capa falhar por qualquer motivo, a proposta sai sem ela (nunca deixa de baixar).
        try {
          const cover = await fetch(RP_COVER_URL);
          if (!cover.ok) throw new Error(`capa: HTTP ${cover.status}`);
          bytes = new Uint8Array(await addCoverPage(bytes, new Uint8Array(await cover.arrayBuffer()), rpCoverLines(quote)));
        } catch (coverError) {
          console.error("Capa da locação não adicionada:", coverError);
        }
      }
      let binary = "";
      const CHUNK = 0x8000;
      for (let i = 0; i < bytes.length; i += CHUNK) {
        binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
      }
      return new Response(JSON.stringify({
        pdf_base64: btoa(binary),
        quote_number: quote.quote_number,
        file_name: `Proposta ${quote.quote_number}.pdf`,
      }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ html, quote_number: quote.quote_number }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

// Logo URLs from storage
const SOIMA_LOGO_URL = "https://untvhsyorhojoviyplax.supabase.co/storage/v1/object/public/logos/soima-logo.webp";
const YELUM_LOGO_URL = "https://untvhsyorhojoviyplax.supabase.co/storage/v1/object/public/logos/yelum-logo.png";
const CREA_LOGO_URL = "https://untvhsyorhojoviyplax.supabase.co/storage/v1/object/public/logos/crea-go-logo.webp";

// Cover & backcover images (served from Supabase storage)
const PDF_COVER_URL = "https://untvhsyorhojoviyplax.supabase.co/storage/v1/object/public/logos/pdf-cover.jpg";
const PDF_BACKCOVER_URL = "https://untvhsyorhojoviyplax.supabase.co/storage/v1/object/public/logos/pdf-backcover.jpg";

function generateQuoteHTML(quote: any, items: any[], creator: any, company: any, productsMap: Record<string, any>, t: Translations, lang: string, quotePanelItems: any[], defaultPanelItems: any[]) {
  const isInternationalUsd = quote.clients?.client_type === "internacional" && quote.currency === "USD" && quote.usd_brl_rate_used;
  const usdRate = quote.usd_brl_rate_used ? Number(quote.usd_brl_rate_used) : null;

  const formatBrl = (value: number) => {
    return `R$ ${Number(value).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatUsd = (value: number) => {
    return `US$ ${Number(value).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatCurrency = (value: number) => {
    const symbols: Record<string, string> = { BRL: "R$", USD: "US$", EUR: "€" };
    const sym = symbols[quote.currency] || quote.currency;
    return `${sym} ${Number(value).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatDate = (d: string) => {
    const date = new Date(d);
    if (lang === "en") {
      const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
    }
    return `${date.getDate().toString().padStart(2, "0")}/${(date.getMonth() + 1).toString().padStart(2, "0")}/${date.getFullYear()}`;
  };

  const formatDateTime = (d: string) => {
    const date = new Date(d);
    return `${formatDate(d)} ${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`;
  };

  const client = quote.clients;
  const co = company || {};

  const categoryLabels: Record<string, string> = {
    grua: t.cat_grua,
    configuracao: t.cat_configuracao,
    torre: t.cat_torre,
    tramo: t.cat_tramo,
    chassis: t.cat_chassis,
    acessorio: t.cat_acessorio,
  };

  // Group items by category
  const grouped: Record<string, any[]> = {};
  for (const item of items) {
    const cat = item.product_category;
    if (!grouped[cat]) grouped[cat] = [];
    grouped[cat].push(item);
  }

  const categoryOrder = ["grua", "configuracao", "torre", "tramo", "chassis", "acessorio"];
  const sortedCategories = categoryOrder.filter((c) => grouped[c]);

  // Build items table
  let itemsHTML = "";
  let idx = 1;
  const hideUnitPrices = !!quote.hide_unit_prices;

  if (isInternationalUsd && usdRate) {
    for (const cat of sortedCategories) {
      itemsHTML += `<tr class="cat-header"><td colspan="${hideUnitPrices ? 4 : 7}">${categoryLabels[cat] || cat}</td></tr>`;
      for (const item of grouped[cat]) {
        const product = productsMap[item.product_id];
        const techDesc = (lang === "en" && product?.descricao_tecnica_en) ? product.descricao_tecnica_en : product?.descricao_tecnica;
        const showTechDesc = product?.show_tech_desc_pdf && techDesc;
        const displayName = (lang === "en" && product?.nome_en) ? product.nome_en : item.product_name;
        const intlBrl = item.international_unit_price_brl || item.unit_price;
        const totalBrl = intlBrl * item.quantity;
        const totalUsd = totalBrl / usdRate;
        itemsHTML += `
          <tr>
            <td class="center">${idx++}</td>
            <td>${item.product_code}</td>
            <td>${displayName}${item.notes ? `<br><small>${item.notes}</small>` : ""}${showTechDesc ? `<br><small class="tech-desc">${techDesc}</small>` : ""}</td>
            <td class="center">${item.quantity}</td>
            ${hideUnitPrices ? "" : `<td class="right">${formatBrl(intlBrl)}</td>
            <td class="right">${formatBrl(totalBrl)}</td>
            <td class="right">${formatUsd(totalUsd)}</td>`}
          </tr>`;
      }
    }
  } else {
    for (const cat of sortedCategories) {
      itemsHTML += `<tr class="cat-header"><td colspan="${hideUnitPrices ? 4 : 5}">${categoryLabels[cat] || cat}</td></tr>`;
      for (const item of grouped[cat]) {
        const product = productsMap[item.product_id];
        const techDesc = (lang === "en" && product?.descricao_tecnica_en) ? product.descricao_tecnica_en : product?.descricao_tecnica;
        const showTechDesc = product?.show_tech_desc_pdf && techDesc;
        const displayName = (lang === "en" && product?.nome_en) ? product.nome_en : item.product_name;
        itemsHTML += `
          <tr>
            <td class="center">${idx++}</td>
            <td>${item.product_code}</td>
            <td>${displayName}${item.notes ? `<br><small>${item.notes}</small>` : ""}${showTechDesc ? `<br><small class="tech-desc">${techDesc}</small>` : ""}</td>
            <td class="center">${item.quantity}</td>
            ${hideUnitPrices ? "" : `<td class="right">${formatCurrency(item.total_price)}</td>`}
          </tr>`;
      }
    }
  }

  const validityDate = new Date(quote.__validity_base || quote.created_at);
  validityDate.setDate(validityDate.getDate() + (quote.validity_days || 30));

  // Grua specs block
  const gruaItems = (grouped["grua"] || []).filter((i: any) => i.grua_lanca_m || i.grua_altura_torre_m || i.grua_carga_maxima_kg || i.grua_carga_ponta_kg || i.grua_altura_trabalho_m);
  const gruaSpecsHTML = gruaItems.length > 0 ? `
  <div class="section">
    <div class="section-title">${t.crane_specs}</div>
    ${gruaItems.map((gi: any) => `
    <div class="specs-box" style="margin-bottom: 8px;">
      <div class="specs-product">${gi.product_name}</div>
      <div class="specs-grid">
        ${gi.grua_lanca_m ? `<div><span class="label">${t.jib}:</span> <span class="value">${gi.grua_lanca_m} m</span></div>` : ""}
        ${gi.grua_altura_torre_m ? `<div><span class="label">${t.tower_height}:</span> <span class="value">${gi.grua_altura_torre_m} m</span></div>` : ""}
        ${gi.grua_carga_maxima_kg ? `<div><span class="label">${t.max_load}:</span> <span class="value">${Number(gi.grua_carga_maxima_kg).toLocaleString("pt-BR")} kg</span></div>` : ""}
        ${gi.grua_carga_ponta_kg ? `<div><span class="label">${t.tip_load}:</span> <span class="value">${Number(gi.grua_carga_ponta_kg).toLocaleString("pt-BR")} kg</span></div>` : ""}
        ${gi.grua_altura_trabalho_m ? `<div><span class="label">${t.working_height}:</span> <span class="value">${gi.grua_altura_trabalho_m} m</span></div>` : ""}
      </div>
    </div>`).join("")}
  </div>` : "";

  // Totals section
  let totalsHTML = "";
  if (isInternationalUsd && usdRate) {
    const totalUsd = quote.total / usdRate;
    totalsHTML = `
    <div class="totals">
      <div class="totals-box" style="width: 350px;">
        <div class="totals-row total">
          <span>${t.total_brl_label}</span>
          <span>${formatBrl(quote.total)}</span>
        </div>
        <div class="totals-row total" style="border-top: none; margin-top: 0;">
          <span>${t.total_est_usd}</span>
          <span>${formatUsd(totalUsd)}</span>
        </div>
      </div>
    </div>
    <div style="text-align: right; font-size: 9px; color: #666; margin-top: 4px;">
      ${t.usd_rate_used}: ${usdRate.toFixed(4)}${quote.usd_brl_rate_updated_at ? ` (${t.updated_on} ${formatDateTime(quote.usd_brl_rate_updated_at)})` : ""}
    </div>`;
  } else {
    totalsHTML = `
    <div class="totals">
      <div class="totals-box">
        <div class="totals-row total">
          <span>${t.total}</span>
          <span>${formatCurrency(quote.total)}</span>
        </div>
      </div>
    </div>`;

  }


  // Items table header
  const tableHeaderHTML = isInternationalUsd && usdRate ? (hideUnitPrices ? `
    <tr>
      <th class="center" style="width:35px">#</th>
      <th style="width:90px">${t.code}</th>
      <th>${t.description}</th>
      <th class="center" style="width:40px">${t.qty}</th>
    </tr>` : `
    <tr>
      <th class="center" style="width:35px">#</th>
      <th style="width:90px">${t.code}</th>
      <th>${t.description}</th>
      <th class="center" style="width:40px">${t.qty}</th>
      <th class="right" style="width:100px">${t.unit_intl_brl}</th>
      <th class="right" style="width:100px">${t.total_brl}</th>
      <th class="right" style="width:100px">${t.est_usd}</th>
    </tr>`) : (hideUnitPrices ? `
    <tr>
      <th class="center" style="width:40px">#</th>
      <th style="width:100px">${t.code}</th>
      <th>${t.description}</th>
      <th class="center" style="width:50px">${t.qty}</th>
    </tr>` : `
    <tr>
      <th class="center" style="width:40px">#</th>
      <th style="width:100px">${t.code}</th>
      <th>${t.description}</th>
      <th class="center" style="width:50px">${t.qty}</th>
      <th class="right" style="width:110px">${t.total}</th>
    </tr>`);

  // Company header info
  const companyName = co.company_name || "SOIMA Brasil";
  const companySubtitle = co.razao_social || "Equipamentos para Construção Civil";
  const companyPhone = co.phone || "";
  const companyEmail = co.email || "";
  const companyWebsite = co.website || "";
  const companyCrea = co.crea_registration || "";

  // Status translation
  // Proposta ainda não finalizada: o PDF mostra só "Rev. N" (sem a palavra "Rascunho").
  const statusLabel = quote.status === "draft"
    ? `Rev. ${quote.__revision_number ?? 0}`
    : (quote.status === "finalized" ? t.status_finalized : t.status_cancelled) + ` · Rev. ${quote.__revision_number ?? 0}`;

  // International disclaimer
  const disclaimerHTML = isInternationalUsd ? `
  <div style="margin-top: 10px; padding: 8px; border: 1px solid #e0c36a; background: #fef9e7; border-radius: 4px; font-size: 9px; color: #7d6608;">
    <strong>${lang === "en" ? "Note:" : "Nota:"}</strong> ${t.usd_disclaimer}
  </div>` : "";

  const htmlLang = lang === "en" ? "en" : "pt-BR";

  // Cover overlay data
  const clientName = client?.nome_fantasia || client?.razao_social || "-";
  const clientCityUf = client?.cidade && client?.estado ? `${client.cidade} \u2022 ${client.estado}` : (client?.cidade || client?.estado || "");
  const coverDate = formatDate(quote.created_at);

  return `<!DOCTYPE html>
<html lang="${htmlLang}">
<head>
<meta charset="UTF-8">
<title>${t.title} ${quote.quote_number}</title>
<style>
  @page { size: A4; margin: 0; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Segoe UI', Arial, sans-serif; font-size: 11px; color: #1a1a1a; line-height: 1.5; }

  /* Print toolbar - hidden during print */
  .print-toolbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 9999;
    background: #0047AB; color: white; padding: 12px 24px;
    display: flex; align-items: center; justify-content: center; gap: 16px;
    font-family: 'Segoe UI', Arial, sans-serif; font-size: 14px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  }
  .print-toolbar button {
    background: white; color: #0047AB; border: none; padding: 8px 24px;
    border-radius: 6px; font-size: 14px; font-weight: 600; cursor: pointer;
  }
  .print-toolbar button:hover { background: #e8eef7; }
  .print-toolbar p { margin: 0; opacity: 0.85; font-size: 12px; }

   @media print {
    .print-toolbar { display: none !important; }
    body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; color-adjust: exact !important; }
  }

  /* Fixed header on all content pages (hidden behind covers via z-index) */
  .page-header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    padding: 6px 15mm;
    font-size: 7px;
    color: #999;
    text-align: right;
    z-index: 10;
    background: white;
  }

  /* Content pages get padding to simulate margins */
  .content-page {
    padding: 20mm 15mm 20mm 15mm;
    width: 100%;
    box-sizing: border-box;
    page-break-after: always;
  }

  /* Fixed footer removed — now inline only on final page */

   /* Footer is hidden on cover/backcover via z-index: cover images (z-index:20) sit above footer (z-index:10) */

  /* Cover & backcover full-bleed pages */
  .cover-page, .backcover-page {
    width: 210mm;
    height: 297mm;
    margin: 0;
    padding: 0;
    position: relative;
    page-break-after: always;
    overflow: hidden;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
    color-adjust: exact !important;
  }
   .cover-bg-img {
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    object-fit: cover;
    display: block;
    z-index: 20;
  }
  .cover-overlay {
    position: absolute;
    top: 40px;
    right: 40px;
    text-align: right;
    color: #1a365d;
    font-size: 11px;
    opacity: 1;
    line-height: 1.8;
    font-family: 'Segoe UI', Arial, sans-serif;
    letter-spacing: 0.3px;
     z-index: 21;
  }
  .cover-overlay .cover-label {
    font-size: 10px;
    opacity: 0.7;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #0047AB; padding-bottom: 12px; margin-bottom: 16px; }
  .header-left { display: flex; align-items: flex-start; gap: 12px; }
  .header-logo { height: 50px; width: auto; }
  .company { font-size: 20px; font-weight: 700; color: #0047AB; letter-spacing: 1px; }
  .company small { display: block; font-size: 10px; color: #666; font-weight: 400; letter-spacing: 0; }
  .company-contact { font-size: 9px; color: #666; margin-top: 4px; line-height: 1.6; }
  .quote-info { text-align: right; }
  .quote-number { font-size: 16px; font-weight: 700; color: #0047AB; }
  .quote-meta { font-size: 10px; color: #666; margin-top: 4px; }

  .section { margin-bottom: 14px; }
  .section-title { font-size: 11px; font-weight: 700; color: #0047AB; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid #ddd; padding-bottom: 3px; margin-bottom: 6px; }

  .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; font-size: 10px; }
  .info-grid .label { color: #666; }
  .info-grid .value { font-weight: 500; }

  .specs-box { background: #f0f4fa; border: 1px solid #c8d6e8; border-radius: 4px; padding: 10px 14px; }
  .specs-product { font-weight: 700; font-size: 12px; color: #0047AB; margin-bottom: 6px; }
  .specs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; font-size: 11px; }
  .specs-grid .label { color: #555; }
  .specs-grid .value { font-weight: 600; }

  table { width: 100%; border-collapse: collapse; font-size: 10px; }
  table th { background: #0047AB; color: white; padding: 6px 8px; text-align: left; font-weight: 600; }
  table td { padding: 5px 8px; border-bottom: 1px solid #eee; }
  table tr:nth-child(even) { background: #f8f9fa; }
  .cat-header td { background: #e8eef7; font-weight: 700; color: #0047AB; font-size: 10px; padding: 4px 8px; }
  .center { text-align: center; }
  .right { text-align: right; }
  .tech-desc { color: #555; font-style: italic; display: block; margin-top: 2px; }

  .totals { margin-top: 12px; display: flex; justify-content: flex-end; }
  .totals-box { width: 250px; font-size: 11px; }
  .totals-row { display: flex; justify-content: space-between; padding: 3px 0; }
  .totals-row.total { border-top: 2px solid #0047AB; font-size: 14px; font-weight: 700; color: #0047AB; padding-top: 6px; margin-top: 4px; }
  .totals-row.discount { color: #c0392b; }

  .conditions { font-size: 10px; }
  .conditions-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; }

  .footer { margin-top: 24px; border-top: 2px solid #0047AB; padding-top: 8px; font-size: 9px; color: #555; text-align: center; line-height: 1.6; }
  .footer-logos { display: flex; justify-content: center; align-items: center; gap: 24px; margin-top: 10px; }
  .footer-logos img { height: 40px; width: auto; }
  .footer .company-legal { font-weight: 600; color: #333; }
  .signature { margin-top: 40px; display: flex; justify-content: space-around; }
  .sig-line { width: 200px; text-align: center; border-top: 1px solid #333; padding-top: 4px; font-size: 10px; }

  /* Scope table */
  .scope-table { width: 100%; border-collapse: collapse; margin-top: 8px; }
  .scope-table th { background: #0047AB; color: white; padding: 8px 12px; text-align: left; font-size: 11px; font-weight: 600; }
  .scope-table td { padding: 6px 12px; border-bottom: 1px solid #e0e0e0; font-size: 10px; }
  .scope-table tr:nth-child(even) { background: #f0f4fa; }
  .scope-table .label-cell { font-weight: 600; color: #333; width: 45%; }

  /* Panel list */
  .panel-list { list-style: none; padding: 0; margin: 8px 0; }
  .panel-list li { padding: 4px 0 4px 20px; position: relative; font-size: 10px; line-height: 1.5; }
  .panel-list li::before { content: "\\2713"; position: absolute; left: 0; color: #0047AB; font-weight: bold; }

  .motor-table { width: 100%; border-collapse: collapse; margin-top: 8px; }
  .motor-table th { background: #0047AB; color: white; padding: 6px 10px; text-align: left; font-size: 10px; }
  .motor-table td { padding: 5px 10px; border-bottom: 1px solid #e0e0e0; font-size: 10px; }
  .motor-table tr:nth-child(even) { background: #f0f4fa; }

  /* Summary box */
  .summary-box { background: #f7f8fa; border: 1px solid #d0d5dd; border-radius: 4px; padding: 10px 14px; margin-bottom: 14px; }
  .summary-box .summary-title { font-size: 11px; font-weight: 700; color: #0047AB; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid #ddd; padding-bottom: 3px; margin-bottom: 6px; }
  .summary-box .summary-items { list-style: none; padding: 0; margin: 0 0 6px 0; }
  .summary-box .summary-items li { font-size: 9.5px; padding: 1px 0 1px 14px; position: relative; color: #333; }
  .summary-box .summary-items li::before { content: "•"; position: absolute; left: 2px; color: #0047AB; font-weight: bold; }
  .summary-box .summary-totals { font-size: 10px; border-top: 1px solid #ddd; padding-top: 4px; margin-top: 2px; }
  .summary-box .summary-totals .summary-total-row { display: flex; justify-content: space-between; padding: 1px 0; }
  .summary-box .summary-totals .summary-total-row.grand { font-weight: 700; color: #0047AB; font-size: 11px; }
  .summary-box .summary-totals .summary-total-row.discount { color: #c0392b; }

  /* Warranty */
  .warranty-section { page-break-inside: avoid; }
  .warranty-intro { font-size: 10px; line-height: 1.6; margin-bottom: 8px; color: #333; }
  .warranty-list { list-style: none; padding: 0; margin: 8px 0; }
  .warranty-list li { padding: 4px 0 4px 20px; position: relative; font-size: 10px; line-height: 1.5; }
  .warranty-list li::before { content: "\\2022"; position: absolute; left: 6px; color: #0047AB; font-weight: bold; }
  .warranty-terms { font-size: 10px; font-weight: 600; color: #0047AB; margin-top: 8px; line-height: 1.6; }

  .final-page {
    display: flex;
    flex-direction: column;
    min-height: calc(297mm - 40mm);
  }
</style>
</head>
<body>
  <!-- PRINT TOOLBAR -->
  <div class="print-toolbar">
    <button onclick="window.print()">📄 Salvar como PDF</button>
    <p>Clique no botão acima e selecione "Salvar como PDF" no destino da impressora</p>
  </div>

  <!-- CAPA -->
  <div class="cover-page">
    <img src="${PDF_COVER_URL}" class="cover-bg-img" alt="Capa" />
    <div class="cover-overlay">
      ${lang === "en" ? "Proposal" : "Proposta"} nº ${quote.quote_number}<br>
      ${clientName}<br>
      ${clientCityUf ? `${clientCityUf}<br>` : ""}
      ${lang === "en" ? "Issued on" : "Emitida em"}: ${coverDate}
    </div>
  </div>

  <!-- FIXED HEADER (repeats on all printed pages, hidden behind covers) -->
  <div class="page-header">
    ${t.generated_on} ${formatDate(new Date().toISOString())} ${t.by} ${creator?.name || "Sistema"} (${creator?.email || ""})
  </div>

  <!-- Footer removed from here — now inline only on final page -->

  <!-- CONTEÚDO - PÁGINA 1: Cliente / Projeto / Itens / Totais -->
  <div class="content-page">
  ${buildPageHeader(quote, companyName, companySubtitle, companyPhone, companyEmail, companyWebsite, companyCrea, statusLabel, validityDate, t)}

  <div class="section">
    <div class="section-title">${t.client}</div>
    <div class="info-grid">
      <div><span class="label">${t.razao_social}:</span> <span class="value">${client?.razao_social || "-"}</span></div>
      <div><span class="label">${t.tipo}:</span> <span class="value">${client?.client_type === "nacional" ? t.nacional : t.internacional}</span></div>
      ${client?.cnpj ? `<div><span class="label">CNPJ:</span> <span class="value">${client.cnpj}</span></div>` : ""}
      ${client?.cpf ? `<div><span class="label">CPF:</span> <span class="value">${client.cpf}</span></div>` : ""}
      ${client?.tax_id ? `<div><span class="label">Tax ID:</span> <span class="value">${client.tax_id}</span></div>` : ""}
      ${client?.email ? `<div><span class="label">${t.email}:</span> <span class="value">${client.email}</span></div>` : ""}
      ${client?.telefone ? `<div><span class="label">${t.telefone}:</span> <span class="value">${client.telefone}</span></div>` : ""}
      ${client?.cidade && client?.estado ? `<div><span class="label">${t.cidade_uf}:</span> <span class="value">${client.cidade}/${client.estado}</span></div>` : ""}
      ${client?.pais && client?.pais !== "Brasil" ? `<div><span class="label">${t.pais}:</span> <span class="value">${client.pais}</span></div>` : ""}
    </div>
  </div>

  ${quote.project_name ? `
  <div class="section">
    <div class="section-title">${t.project}</div>
    <div class="info-grid">
      <div><span class="label">${t.name}:</span> <span class="value">${quote.project_name}</span></div>
      ${quote.project_location ? `<div><span class="label">${t.location}:</span> <span class="value">${quote.project_location}</span></div>` : ""}
    </div>
  </div>
  ` : ""}

  ${gruaSpecsHTML}

  <div class="section">
    <div class="section-title">${t.items_section}</div>
    <table>
      <thead>
        ${tableHeaderHTML}
      </thead>
      <tbody>
        ${itemsHTML || `<tr><td colspan="${hideUnitPrices ? 4 : (isInternationalUsd ? 7 : 5)}" class="center">${t.no_items}</td></tr>`}
      </tbody>
    </table>

    ${totalsHTML}
    ${disclaimerHTML}
  </div>

  </div><!-- end content-page 1 -->

  ${buildContentPage2HTML(quote, items, productsMap, quotePanelItems, defaultPanelItems, t, lang, companyName, companySubtitle, companyPhone, companyEmail, companyWebsite, companyCrea, statusLabel, validityDate)}

  ${buildFinalPageHTML(quote, items, productsMap, client, companyName, companySubtitle, companyPhone, companyEmail, companyWebsite, companyCrea, statusLabel, validityDate, t, lang, isInternationalUsd, co, creator)}

  <!-- CONTRACAPA -->
  <div class="backcover-page" style="page-break-before: always;">
    <img src="${PDF_BACKCOVER_URL}" class="cover-bg-img" alt="Contracapa" />
  </div>
</body>
</html>`;
}

// ── Page Header (repeated on every content page) ──
function buildPageHeader(quote: any, companyName: string, companySubtitle: string, companyPhone: string, companyEmail: string, companyWebsite: string, companyCrea: string, statusLabel: string, validityDate: Date, t: Translations): string {
  const formatDateSimple = (d: string) => {
    const date = new Date(d);
    return `${date.getDate().toString().padStart(2, "0")}/${(date.getMonth() + 1).toString().padStart(2, "0")}/${date.getFullYear()}`;
  };
  return `
  <div class="header">
    <div class="header-left">
      <img src="${SOIMA_LOGO_URL}" alt="SOIMA" class="header-logo" />
      <div>
        <div class="company">${companyName.toUpperCase()}<small>${companySubtitle}</small></div>
        <div class="company-contact">
          ${companyPhone ? `Tel: ${companyPhone}<br>` : ""}
          ${companyEmail ? `${companyEmail}<br>` : ""}
          ${companyWebsite ? `${companyWebsite}<br>` : ""}
          ${companyCrea ? `${companyCrea}` : ""}
        </div>
      </div>
    </div>
    <div class="quote-info">
      <div class="quote-number">${quote.quote_number}</div>
      <div class="quote-meta">
        ${t.date}: ${formatDateSimple(quote.created_at)}<br>
        ${t.validity}: ${formatDateSimple(validityDate.toISOString())}<br>
        ${quote.status === "draft" ? "" : "Status: "}${statusLabel}
      </div>
    </div>
  </div>`;
}

// ── Revision history (mini log, mirrors contract PDF "Histórico de Revisões") ──
function buildRevisionHistoryHTML(quote: any, lang: string): string {
  const revs: any[] = quote.__revisions || [];
  const en = lang === "en";
  const fmt = (d: string) => new Date(d).toLocaleString(en ? "en-US" : "pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
  const rows = revs.slice(0, 5).map((r) => `<tr>
      <td style="padding:3px 6px;border-bottom:1px solid #eee;">Rev. ${r.version_number}</td>
      <td style="padding:3px 6px;border-bottom:1px solid #eee;">${r.editor}</td>
      <td style="padding:3px 6px;border-bottom:1px solid #eee;">${fmt(r.edited_at)}</td>
    </tr>`).join("");
  return `<div style="margin-top: 14px; font-size: 9px; color: #444; page-break-inside: avoid;">
    <div style="font-weight: bold; margin-bottom: 4px;">${en ? "Revision history" : "Histórico de revisões"} — ${en ? "Current revision" : "Revisão atual"}: ${quote.__revision_number ?? 0}${quote.updated_at ? ` · ${en ? "Last change" : "Última alteração"}: ${fmt(quote.updated_at)}` : ""}</div>
    ${revs.length > 0 ? `<table style="width:100%;border-collapse:collapse;font-size:9px;">
      <thead><tr style="background:#f3f3f3;"><th style="text-align:left;padding:3px 6px;">${en ? "Revision" : "Revisão"}</th><th style="text-align:left;padding:3px 6px;">${en ? "Saved by" : "Salvo por"}</th><th style="text-align:left;padding:3px 6px;">${en ? "Date/time" : "Data/hora"}</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>${revs.length > 5 ? `<div style="margin-top:2px;font-style:italic;">${en ? `+ ${revs.length - 5} earlier revisions` : `+ ${revs.length - 5} revisões anteriores`}</div>` : ""}` : `<div>${en ? "No revisions saved yet." : "Nenhuma revisão salva ainda."}</div>`}
  </div>`;
}

// ── Content Page 2 (optional: Scope + Panel) ──
function buildContentPage2HTML(quote: any, items: any[], productsMap: Record<string, any>, quotePanelItems: any[], defaultPanelItems: any[], t: Translations, lang: string, companyName: string, companySubtitle: string, companyPhone: string, companyEmail: string, companyWebsite: string, companyCrea: string, statusLabel: string, validityDate: Date): string {
  const scopeHTML = buildScopeHTML(quote, items, productsMap, t, lang);
  const panelHTML = buildPanelHTML(quote, quotePanelItems, defaultPanelItems, productsMap, items, t, lang);
  if (!scopeHTML && !panelHTML) return "";
  return `
  <div class="content-page">
    ${scopeHTML}
    ${panelHTML}
  </div>`;
}

// ── Final Page (always: Conditions + Warranty + Validity + Signatures) ──
function buildFinalPageHTML(quote: any, items: any[], productsMap: Record<string, any>, client: any, companyName: string, companySubtitle: string, companyPhone: string, companyEmail: string, companyWebsite: string, companyCrea: string, statusLabel: string, validityDate: Date, t: Translations, lang: string, isInternationalUsd: boolean, co: any, creator: any): string {
  // Truncate notes if too long
  let notesText = quote.notes || "";
  if (notesText.length > 1500) {
    notesText = notesText.substring(0, 1500) + " (...)";
  }

  const formatDateSimple = (d: string) => {
    const date = new Date(d);
    return `${date.getDate().toString().padStart(2, "0")}/${(date.getMonth() + 1).toString().padStart(2, "0")}/${date.getFullYear()}`;
  };

  const warrantyHTML = buildWarrantyHTML(quote, items, productsMap, t, lang);

  // Build summary box
  const categoryLabels: Record<string, string> = {
    grua: t.cat_grua, configuracao: t.cat_configuracao, torre: t.cat_torre,
    tramo: t.cat_tramo, chassis: t.cat_chassis, acessorio: t.cat_acessorio,
  };
  const formatCurrency = (value: number) => {
    const symbols: Record<string, string> = { BRL: "R$", USD: "US$", EUR: "€" };
    const sym = symbols[quote.currency] || quote.currency;
    return `${sym} ${Number(value).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };
  const summaryItems = (items || []).map((item: any) => {
    const catLabel = categoryLabels[item.product_category] || item.product_category;
    return `<li>${catLabel} - ${item.product_name} (x${item.quantity})</li>`;
  }).join("");

  // Proposta internacional em USD: os valores da proposta estão em reais e o dólar é só estimativa.
  const summaryTotalLabel = isInternationalUsd ? `${t.total_brl_label}:` : "Total:";
  const summaryTotalValue = isInternationalUsd
    ? `R$ ${Number(quote.total).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : formatCurrency(quote.total);
  let summaryTotals = `<div class="summary-total-row grand"><span>${summaryTotalLabel}</span><span>${summaryTotalValue}</span></div>`;


  if (isInternationalUsd && quote.usd_brl_rate_used) {
    const usdRate = Number(quote.usd_brl_rate_used);
    const totalUsd = quote.total / usdRate;
    summaryTotals += `<div class="summary-total-row" style="font-size:9px;color:#666;"><span>${lang === "en" ? "Estimated (USD):" : "Estimado (USD):"}</span><span>US$ ${totalUsd.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></div>`;
  }

  const summaryBoxHTML = `
  <div class="summary-box">
    <div class="summary-title">${lang === "en" ? "PROPOSAL SUMMARY" : "RESUMO DA PROPOSTA"}</div>
    <ul class="summary-items">${summaryItems}</ul>
    <div class="summary-totals">${summaryTotals}</div>
  </div>`;

  return `
  <div class="content-page final-page">
    <div>
    ${summaryBoxHTML}

    <div class="section conditions">
      <div class="section-title">${t.conditions}</div>
      <div class="conditions-grid">
        <div><span class="label">${t.currency_label}:</span> <span class="value">${isInternationalUsd ? (lang === "en" ? "BRL (USD estimated)" : "BRL (USD estimado)") : quote.currency}</span></div>
        <div><span class="label">${t.validity_label}:</span> <span class="value">${quote.validity_days} ${t.days}</span></div>
        ${quote.delivery_time ? `<div><span class="label">${t.delivery}:</span> <span class="value">${quote.delivery_time}</span></div>` : ""}
        ${quote.payment_terms ? `<div><span class="label">${t.payment}:</span> <span class="value">${quote.payment_terms}</span></div>` : ""}
        ${quote.freight_terms ? `<div><span class="label">${t.freight}:</span> <span class="value">${quote.freight_terms}</span></div>` : ""}
      </div>
      ${buildPaymentTopicsHTML(quote, lang)}
      ${notesText ? `<div style="margin-top:6px"><span class="label">${t.notes}:</span> <div class="value" style="white-space:pre-line">${notesText}</div></div>` : ""}
    </div>

    ${warrantyHTML}

    <div class="section">
      <div class="section-title">${lang === "en" ? "PROPOSAL VALIDITY" : "VALIDADE DA PROPOSTA"}</div>
      <p style="font-size: 10px; line-height: 1.6;">
        ${lang === "en"
          ? `This proposal is valid for <strong>${quote.validity_days} days</strong> from ${validityFromText(quote, "en", formatDateSimple)}, expiring on <strong>${formatDateSimple(validityDate.toISOString())}</strong>.`
          : `Esta proposta é válida por <strong>${quote.validity_days} dias</strong> a contar ${validityFromText(quote, "pt", formatDateSimple)}, expirando em <strong>${formatDateSimple(validityDate.toISOString())}</strong>.`
        }
      </p>
    </div>

    <div class="signature" style="margin-top: 30px;">
      <div style="text-align: center; width: 220px;">
        <div style="border-top: 1px solid #333; padding-top: 6px; font-size: 10px; font-weight: 600;">${companyName}</div>
        <div style="font-size: 9px; color: #666; margin-top: 2px;">${lang === "en" ? "Supplier" : "Fornecedor"}</div>
      </div>
      <div style="text-align: center; width: 220px;">
        <div style="border-top: 1px solid #333; padding-top: 6px; font-size: 10px; font-weight: 600;">${client?.razao_social || (lang === "en" ? "Client" : "Cliente")}</div>
        <div style="font-size: 9px; color: #666; margin-top: 2px;">${lang === "en" ? "Client" : "Cliente"}</div>
      </div>
    </div>

    ${creator?.name ? `<div style="text-align: center; margin-top: 12px; font-size: 10px; color: #333;">
      <strong>${lang === "en" ? "Salesperson" : "Vendedor"}:</strong> ${creator.name}
    </div>` : ""}

    ${buildRevisionHistoryHTML(quote, lang)}

    <div style="text-align: center; margin-top: 20px; font-size: 9px; color: #555; font-style: italic;">
      ${lang === "en"
        ? "In agreement with the proposal presented above, we give our acceptance on the date ___/___/______."
        : "Em acordo com a proposta acima apresentada, damos nosso aceite na data ___/___/______."}
    </div>

    ${isInternationalUsd ? `<div style="margin-top: 16px; font-size: 9px; color: #7d6608; text-align: center; font-style: italic;">${t.usd_disclaimer}</div>` : ""}
    </div>

    <div class="footer" style="margin-top: auto;">
      <div class="company-legal">${co.razao_social || companyName}</div>
      ${co.cnpj ? `CNPJ: ${co.cnpj}` : ""}${co.address ? ` · ${co.address}` : ""}
      <div class="footer-logos">
        <img src="${YELUM_LOGO_URL}" alt="Yelum Seguradora" />
        <img src="${CREA_LOGO_URL}" alt="CREA-GO" />
      </div>
    </div>
  </div>`;
}

// ── Payment Topics ──
function buildPaymentTopicsHTML(quote: any, lang: string): string {
  const items = quote.payment_terms_items;
  if (!items || !Array.isArray(items) || items.length === 0) return "";
  const filtered = items.filter((i: any) => i.text && i.text.trim());
  if (filtered.length === 0) return "";
  const title = lang === "en" ? "Payment Terms" : "Condições de Pagamento";
  return `
  <div style="margin-top: 6px;">
    <span class="label">${title}:</span>
    <ul style="margin: 4px 0 0 16px; padding: 0; font-size: 10px; line-height: 1.6;">
      ${filtered.map((i: any) => `<li>${i.text}</li>`).join("")}
    </ul>
  </div>`;
}


function formatKg(val: number | null | undefined): string {
  if (val == null) return "";
  return `${Number(val).toLocaleString("pt-BR")} kg`;
}

// ── ESCOPO DO FORNECIMENTO ──
function buildScopeHTML(quote: any, items: any[], productsMap: Record<string, any>, t: Translations, lang: string): string {
  const gruaItem = items.find((i: any) => i.product_category === "grua");
  if (!gruaItem) return "";
  const product = productsMap[gruaItem.product_id] || {};
  const modelName = gruaItem.product_name || "";
  const resolve = (qf: string, pf: string) => {
    if (quote.spec_override_enabled && quote[qf]) return quote[qf];
    if (product[pf]) return product[pf];
    return null;
  };
  const rows: [string, string | null][] = [
    [t.scope_type, resolve("spec_tipo", "spec_tipo")],
    [t.scope_jib_length, gruaItem.grua_lanca_m ? `${gruaItem.grua_lanca_m} m` : (quote.grua_lanca_m ? `${quote.grua_lanca_m} m` : null)],
    [t.scope_tower_height, gruaItem.grua_altura_torre_m ? `${gruaItem.grua_altura_torre_m} m` : (quote.grua_altura_torre_m ? `${quote.grua_altura_torre_m} m` : null)],
    [t.scope_working_height, gruaItem.grua_altura_trabalho_m ? `${gruaItem.grua_altura_trabalho_m} m` : (quote.grua_altura_trabalho_m ? `${quote.grua_altura_trabalho_m} m` : null)],
    [t.scope_tip_load, gruaItem.grua_carga_ponta_kg ? formatKg(gruaItem.grua_carga_ponta_kg) : (quote.grua_carga_ponta_kg ? formatKg(quote.grua_carga_ponta_kg) : null)],
    [t.scope_max_load, gruaItem.grua_carga_maxima_kg ? formatKg(gruaItem.grua_carga_maxima_kg) : (quote.grua_carga_maxima_kg ? formatKg(quote.grua_carga_maxima_kg) : null)],
    [t.scope_vel_elevation, resolve("spec_vel_elevacao", "spec_vel_elevacao")],
    [t.scope_vel_rotation, resolve("spec_vel_rotacao", "spec_vel_rotacao")],
    [t.scope_vel_translation, resolve("spec_vel_translacao", "spec_vel_translacao")],
  ];
  const filledRows = rows.filter(([_, v]) => v != null && v !== "");
  if (filledRows.length === 0) return "";
  const rowsHTML = filledRows.map(([label, value]) => `<tr><td class="label-cell">${label}</td><td>${value}</td></tr>`).join("");
  return `
  <div class="section" style="page-break-inside: avoid;">
    <div class="section-title">${t.scope_title}: ${modelName}</div>
    <table class="scope-table">
      <thead><tr><th colspan="2">${lang === "en" ? "DESCRIPTION" : "DESCRIÇÃO"}</th></tr></thead>
      <tbody>${rowsHTML}</tbody>
    </table>
  </div>`;
}

// ── ITENS INTEGRANTES DO PAINEL ──
function buildPanelHTML(quote: any, quotePanelItems: any[], defaultPanelItems: any[], productsMap: Record<string, any>, items: any[], t: Translations, lang: string): string {
  const panelItems = quotePanelItems.length > 0 ? quotePanelItems : defaultPanelItems;
  const hasVoltage = quote.panel_voltage && quote.panel_voltage !== "";
  const hasMotors = quote.panel_include_motors;
  const hasPotenciaTotal = quote.panel_potencia_total != null;
  if (panelItems.length === 0 && !hasVoltage && !hasMotors && !hasPotenciaTotal) return "";
  let listHTML = panelItems.map((pi: any) => `<li>${pi.item_text}</li>`).join("");
  
  // Voltage + Potência total on same line
  if (hasVoltage || hasPotenciaTotal) {
    let voltPotLine = "";
    if (hasVoltage) voltPotLine += `${t.panel_voltage_label}: ${quote.panel_voltage}V`;
    if (hasVoltage && hasPotenciaTotal) voltPotLine += " — ";
    if (hasPotenciaTotal) voltPotLine += `${lang === "en" ? "Total power" : "Potência total"}: ${quote.panel_potencia_total} kW`;
    listHTML += `<li>${voltPotLine}</li>`;
  }

  let motorHTML = "";
  if (hasMotors) {
    const gruaItem = items.find((i: any) => i.product_category === "grua");
    const product = productsMap[gruaItem?.product_id] || {};
    const voltage = quote.panel_voltage ? `${quote.panel_voltage}V` : "";
    const maxLoadKg = gruaItem?.grua_carga_maxima_kg ?? quote.grua_carga_maxima_kg ?? null;
    const totalPower = quote.panel_potencia_total ?? null;
    const resolveMotor = (qKw: string, qHp: string, qVel: string, pKw: string, pHp: string, pVel: string) => {
      const kw = quote[qKw] ?? product[pKw] ?? null;
      const hp = quote[qHp] ?? product[pHp] ?? null;
      const vel = quote[qVel] || product[pVel] || "";
      if (!kw && !hp && !vel) return null;
      // Velocidade column
      const velCell = vel || "—";
      // Potência column (com tensão embutida)
      const pParts: string[] = [];
      if (kw) pParts.push(`${kw} daN.m`);
      if (hp) pParts.push(`${hp} kW`);
      if (voltage) pParts.push(voltage);
      const powerCell = pParts.join(" / ") || "—";
      return { vel: velCell, power: powerCell };
    };
    const motorRows: [string, { vel: string; power: string } | null][] = [
      [t.panel_motor_elevation, resolveMotor("panel_motor_elev_kw", "panel_motor_elev_hp", "panel_motor_elev_vel", "default_motor_elev_kw", "default_motor_elev_hp", "default_motor_elev_vel")],
      [t.panel_motor_translation, resolveMotor("panel_motor_trans_kw", "panel_motor_trans_hp", "panel_motor_trans_vel", "default_motor_trans_kw", "default_motor_trans_hp", "default_motor_trans_vel")],
      [t.panel_motor_rotation, resolveMotor("panel_motor_rot_kw", "panel_motor_rot_hp", "panel_motor_rot_vel", "default_motor_rot_kw", "default_motor_rot_hp", "default_motor_rot_vel")],
    ];
    const filledMotors = motorRows.filter(([_, v]) => v != null) as [string, { vel: string; power: string }][];
    if (filledMotors.length > 0) {
      // Capacidade máxima (com potência máxima) — uma linha só, no rodapé da tabela
      const maxCapCell = [
        maxLoadKg ? `${Number(maxLoadKg).toLocaleString("pt-BR")} kg` : null,
        totalPower ? `${totalPower} kW` : null,
      ].filter(Boolean).join(" / ") || "—";
      const headers = `<tr><th>${t.panel_motor_item}</th><th>${t.panel_motor_velocity}</th><th>${t.panel_motor_power}</th><th>${t.panel_motor_max_capacity}</th></tr>`;
      const bodyRows = filledMotors.map(([label, spec], idx) => {
        const isFirst = idx === 0;
        const maxCell = isFirst
          ? `<td rowspan="${filledMotors.length}" style="vertical-align: middle; text-align: center;">${maxCapCell}</td>`
          : "";
        return `<tr><td>${label}</td><td>${spec.vel}</td><td>${spec.power}</td>${maxCell}</tr>`;
      }).join("");
      motorHTML = `<table class="motor-table"><thead>${headers}</thead><tbody>${bodyRows}</tbody></table>`;
    }
  }
  return `
  <div class="section" style="page-break-inside: avoid;">
    <div class="section-title">${t.panel_title}</div>
    <ul class="panel-list">${listHTML}</ul>
    ${motorHTML}
  </div>`;
}


// ── GARANTIA ──
function buildWarrantyHTML(quote: any, items: any[], productsMap: Record<string, any>, t: Translations, lang: string): string {
  const gruaItem = items.find((i: any) => i.product_category === "grua");
  const product = productsMap[gruaItem?.product_id] || {};
  const sy = quote.warranty_struct_years ?? product.default_warranty_struct_years ?? 3;
  const cy = quote.warranty_components_years ?? product.default_warranty_components_years ?? 2;
  const allZero = sy === 0 && cy === 0;
  const pl = (n: number) => n === 1 ? t.warranty_year_singular : t.warranty_year_plural;
  let termsPhrase = "";
  if (allZero) { termsPhrase = t.warranty_not_included; }
  else {
    const parts: string[] = [];
    if (sy > 0) parts.push(`${sy} ${pl(sy)} ${t.warranty_structural}`);
    if (cy > 0) parts.push(`${cy} ${pl(cy)} ${t.warranty_components}`);
    if (parts.length === 1) termsPhrase = parts[0];
    else termsPhrase = `${parts[0]} ${lang === "en" ? "and" : "e"} ${parts[1]}`;
  }
  return `
  <div class="section warranty-section">
    <div class="section-title">${t.warranty_title}</div>
    <p class="warranty-intro">${t.warranty_intro}</p>
    <ul class="warranty-list">
      ${!allZero ? `<li>${t.warranty_certificate} <strong>${termsPhrase}</strong></li>` : `<li>${t.warranty_not_included}</li>`}
      <li>${t.warranty_delivery}</li>
      <li>${t.warranty_maintenance}</li>
      <li>${t.warranty_norms}</li>
    </ul>
    ${!allZero ? `<div class="warranty-terms">${termsPhrase}.</div>` : ""}
  </div>`;
}

// ── RENTAL PDF ──────────────────────────────────────────────────────────
function generateRentalHTML(quote: any, items: any[], creator: any, company: any, productsMap: Record<string, any>, t: Translations, lang: string): string {
  const formatCurrency = (value: number) => {
    const symbols: Record<string, string> = { BRL: "R$", USD: "US$", EUR: "€" };
    const sym = symbols[quote.currency] || quote.currency;
    return `${sym} ${Number(value).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatDate = (d: string) => {
    const date = new Date(d);
    if (lang === "en") {
      const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
    }
    return `${date.getDate().toString().padStart(2, "0")}/${(date.getMonth() + 1).toString().padStart(2, "0")}/${date.getFullYear()}`;
  };

  const client = quote.clients;
  const co = company || {};
  const companyName = co.company_name || "SOIMA Brasil";
  const companySubtitle = co.razao_social || "Equipamentos para Construção Civil";
  const companyPhone = co.phone || "";
  const companyEmail = co.email || "";
  const companyWebsite = co.website || "";
  const companyCrea = co.crea_registration || "";
  const clientName = client?.nome_fantasia || client?.razao_social || "-";
  const clientCityUf = client?.cidade && client?.estado ? `${client.cidade} • ${client.estado}` : (client?.cidade || client?.estado || "");
  const coverDate = formatDate(quote.created_at);
  const htmlLang = lang === "en" ? "en" : "pt-BR";
  // Proposta ainda não finalizada: o PDF mostra só "Rev. N" (sem a palavra "Rascunho").
  const statusLabel = quote.status === "draft"
    ? `Rev. ${quote.__revision_number ?? 0}`
    : (quote.status === "finalized" ? t.status_finalized : t.status_cancelled) + ` · Rev. ${quote.__revision_number ?? 0}`;

  const validityDate = new Date(quote.__validity_base || quote.created_at);
  validityDate.setDate(validityDate.getDate() + (quote.validity_days || 30));

  // Work type label
  const workTypeLabels: Record<string, string> = {
    residencial: t.rental_work_residential,
    comercial: t.rental_work_commercial,
    industrial: t.rental_work_industrial,
  };
  const terrainLabels: Record<string, string> = {
    plano: t.rental_terrain_flat,
    inclinado: t.rental_terrain_sloped,
    dificil: t.rental_terrain_difficult,
  };

  // Crane item
  const gruaItem = items.find((i: any) => i.product_category === "grua");
  const craneProduct = gruaItem?.product_id ? productsMap[gruaItem.product_id] : null;
  const craneName = gruaItem?.product_name || quote.selected_crane_name || "-";

  // Financial calculations
  const months = quote.rental_duration_months || 0;
  const monthlyValue = quote.rental_monthly_value || 0;
  const rentalSubtotal = monthlyValue * months;
  const mobilization = quote.rental_mobilization || 0;
  const demobilization = quote.rental_demobilization || 0;
  const freight = quote.rental_freight || 0;
  const assembly = quote.rental_assembly || 0;
  const disassembly = quote.rental_disassembly || 0;
  const additionalCosts = mobilization + demobilization + freight + assembly + disassembly;
  const subtotalGeneral = rentalSubtotal + additionalCosts;
  const discountValue = quote.discount_value || 0;
  const afterDiscount = subtotalGeneral - discountValue;
  const taxPercent = quote.rental_tax_percent || 0;
  const taxValue = afterDiscount * (taxPercent / 100);
  const total = afterDiscount + taxValue;
  const hideUnitPrices = !!quote.hide_unit_prices;

  // Included services
  const services: string[] = [];
  if (quote.rental_operator_included) services.push(t.rental_operator);
  if (quote.rental_maintenance_included) services.push(t.rental_maintenance);
  if (quote.rental_insurance_included) services.push(t.rental_insurance);
  if (quote.rental_technical_assistance) services.push(t.rental_tech_assistance);

  // Crane specs
  const lanca = gruaItem?.grua_lanca_m || quote.grua_lanca_m;
  const alturaTorre = gruaItem?.grua_altura_torre_m || quote.grua_altura_torre_m;
  const cargaMax = gruaItem?.grua_carga_maxima_kg || quote.grua_carga_maxima_kg;
  const cargaPonta = gruaItem?.grua_carga_ponta_kg || quote.grua_carga_ponta_kg;
  const alturaTrabalho = gruaItem?.grua_altura_trabalho_m || quote.grua_altura_trabalho_m;

  return `<!DOCTYPE html>
<html lang="${htmlLang}">
<head>
<meta charset="UTF-8">
<title>${t.rental_title} ${quote.quote_number}</title>
<style>
  @page { size: A4; margin: 0; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Segoe UI', Arial, sans-serif; font-size: 11px; color: #1a1a1a; line-height: 1.5; }

  .print-toolbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 9999;
    background: #0047AB; color: white; padding: 12px 24px;
    display: flex; align-items: center; justify-content: center; gap: 16px;
    font-family: 'Segoe UI', Arial, sans-serif; font-size: 14px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  }
  .print-toolbar button {
    background: white; color: #0047AB; border: none; padding: 8px 24px;
    border-radius: 6px; font-size: 14px; font-weight: 600; cursor: pointer;
  }
  .print-toolbar button:hover { background: #e8eef7; }
  .print-toolbar p { margin: 0; opacity: 0.85; font-size: 12px; }

  @media print {
    .print-toolbar { display: none !important; }
    body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; color-adjust: exact !important; }
  }

  .page-header {
    position: fixed; top: 0; left: 0; right: 0;
    padding: 6px 15mm; font-size: 7px; color: #999; text-align: right; z-index: 10; background: white;
  }

  .content-page {
    padding: 20mm 15mm 20mm 15mm; width: 100%; box-sizing: border-box; page-break-after: always;
  }

  .cover-page, .backcover-page {
    width: 210mm; height: 297mm; margin: 0; padding: 0; position: relative;
    page-break-after: always; overflow: hidden;
    -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; color-adjust: exact !important;
  }
  .cover-bg-img {
    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
    object-fit: cover; display: block; z-index: 20;
  }
  .cover-overlay {
    position: absolute; top: 40px; right: 40px; text-align: right;
    color: #1a365d; font-size: 11px; opacity: 1; line-height: 1.8;
    font-family: 'Segoe UI', Arial, sans-serif; letter-spacing: 0.3px; z-index: 21;
  }
  .cover-overlay .cover-label { font-size: 10px; opacity: 0.7; text-transform: uppercase; letter-spacing: 1px; }

  .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #0047AB; padding-bottom: 12px; margin-bottom: 16px; }
  .header-left { display: flex; align-items: flex-start; gap: 12px; }
  .header-logo { height: 50px; width: auto; }
  .company { font-size: 20px; font-weight: 700; color: #0047AB; letter-spacing: 1px; }
  .company small { display: block; font-size: 10px; color: #666; font-weight: 400; letter-spacing: 0; }
  .company-contact { font-size: 9px; color: #666; margin-top: 4px; line-height: 1.6; }
  .quote-info { text-align: right; }
  .quote-number { font-size: 16px; font-weight: 700; color: #0047AB; }
  .quote-meta { font-size: 10px; color: #666; margin-top: 4px; }

  .section { margin-bottom: 14px; }
  .section-title { font-size: 11px; font-weight: 700; color: #0047AB; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid #ddd; padding-bottom: 3px; margin-bottom: 6px; }

  .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; font-size: 10px; }
  .info-grid .label { color: #666; }
  .info-grid .value { font-weight: 500; }

  .specs-box { background: #f0f4fa; border: 1px solid #c8d6e8; border-radius: 4px; padding: 10px 14px; }
  .specs-product { font-weight: 700; font-size: 12px; color: #0047AB; margin-bottom: 6px; }
  .specs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; font-size: 11px; }
  .specs-grid .label { color: #555; }
  .specs-grid .value { font-weight: 600; }

  .cost-table { width: 100%; border-collapse: collapse; margin-top: 8px; }
  .cost-table th { background: #0047AB; color: white; padding: 8px 12px; text-align: left; font-size: 11px; font-weight: 600; }
  .cost-table td { padding: 6px 12px; border-bottom: 1px solid #e0e0e0; font-size: 10px; }
  .cost-table tr:nth-child(even) { background: #f0f4fa; }
  .cost-table .right { text-align: right; }
  .cost-table .subtotal-row td { background: #e8eef7; font-weight: 600; }
  .cost-table .discount-row td { color: #c0392b; }
  .cost-table .total-row td { background: #0047AB; color: white; font-size: 13px; font-weight: 700; }

  .services-list { list-style: none; padding: 0; margin: 8px 0; }
  .services-list li { padding: 4px 0 4px 20px; position: relative; font-size: 10px; line-height: 1.5; }
  .services-list li::before { content: "\\2713"; position: absolute; left: 0; color: #0047AB; font-weight: bold; }

  .conditions { font-size: 10px; }
  .conditions-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; }

  .footer { margin-top: 24px; border-top: 2px solid #0047AB; padding-top: 8px; font-size: 9px; color: #555; text-align: center; line-height: 1.6; }
  .footer-logos { display: flex; justify-content: center; align-items: center; gap: 24px; margin-top: 10px; }
  .footer-logos img { height: 40px; width: auto; }
  .footer .company-legal { font-weight: 600; color: #333; }

  .signature { margin-top: 40px; display: flex; justify-content: space-around; }

  .final-page { display: flex; flex-direction: column; min-height: calc(297mm - 40mm); }

  .rental-badge {
    display: inline-block; background: #e8eef7; color: #0047AB; font-size: 9px; font-weight: 700;
    padding: 2px 8px; border-radius: 3px; text-transform: uppercase; letter-spacing: 0.5px; margin-left: 8px;
  }
</style>
</head>
<body>
  <div class="print-toolbar">
    <button onclick="window.print()">📄 ${lang === "en" ? "Save as PDF" : "Salvar como PDF"}</button>
    <p>${lang === "en" ? "Click the button above and select 'Save as PDF' as the printer destination" : "Clique no botão acima e selecione 'Salvar como PDF' no destino da impressora"}</p>
  </div>

  <!-- CAPA -->
  <div class="cover-page">
    <img src="${PDF_COVER_URL}" class="cover-bg-img" alt="Capa" />
    <div class="cover-overlay">
      ${lang === "en" ? "Rental Proposal" : "Proposta de Locação"} nº ${quote.quote_number}<br>
      ${clientName}<br>
      ${clientCityUf ? `${clientCityUf}<br>` : ""}
      ${lang === "en" ? "Issued on" : "Emitida em"}: ${coverDate}
    </div>
  </div>

  <div class="page-header">
    ${t.generated_on} ${formatDate(new Date().toISOString())} ${t.by} ${creator?.name || "Sistema"} (${creator?.email || ""})
  </div>

  <!-- PAGE 1: Client + Work Site + Crane Specs -->
  <div class="content-page">
    ${buildPageHeader(quote, companyName, companySubtitle, companyPhone, companyEmail, companyWebsite, companyCrea, statusLabel, validityDate, t)}

    <div class="section">
      <div class="section-title">${t.client} <span class="rental-badge">${lang === "en" ? "RENTAL" : "LOCAÇÃO"}</span></div>
      <div class="info-grid">
        <div><span class="label">${t.razao_social}:</span> <span class="value">${client?.razao_social || "-"}</span></div>
        <div><span class="label">${t.tipo}:</span> <span class="value">${client?.client_type === "nacional" ? t.nacional : t.internacional}</span></div>
        ${client?.cnpj ? `<div><span class="label">CNPJ:</span> <span class="value">${client.cnpj}</span></div>` : ""}
        ${client?.cpf ? `<div><span class="label">CPF:</span> <span class="value">${client.cpf}</span></div>` : ""}
        ${client?.email ? `<div><span class="label">${t.email}:</span> <span class="value">${client.email}</span></div>` : ""}
        ${client?.telefone ? `<div><span class="label">${t.telefone}:</span> <span class="value">${client.telefone}</span></div>` : ""}
        ${client?.cidade && client?.estado ? `<div><span class="label">${t.cidade_uf}:</span> <span class="value">${client.cidade}/${client.estado}</span></div>` : ""}
      </div>
    </div>

    <div class="section">
      <div class="section-title">${t.rental_work_site}</div>
      <div class="info-grid">
        ${quote.project_name ? `<div><span class="label">${t.name}:</span> <span class="value">${quote.project_name}</span></div>` : ""}
        ${quote.project_location ? `<div><span class="label">${t.location}:</span> <span class="value">${quote.project_location}</span></div>` : ""}
        ${quote.rental_work_type ? `<div><span class="label">${t.rental_work_type_label}:</span> <span class="value">${workTypeLabels[quote.rental_work_type] || quote.rental_work_type}</span></div>` : ""}
        ${quote.rental_height_needed ? `<div><span class="label">${t.rental_height_needed}:</span> <span class="value">${quote.rental_height_needed} m</span></div>` : ""}
        ${quote.rental_jib_needed ? `<div><span class="label">${t.rental_jib_needed}:</span> <span class="value">${quote.rental_jib_needed} m</span></div>` : ""}
        ${quote.rental_max_weight ? `<div><span class="label">${t.rental_max_weight_label}:</span> <span class="value">${Number(quote.rental_max_weight).toLocaleString("pt-BR")} kg</span></div>` : ""}
        ${months ? `<div><span class="label">${t.rental_duration}:</span> <span class="value">${months} ${t.rental_months}</span></div>` : ""}
        ${quote.rental_start_date ? `<div><span class="label">${t.rental_start_date}:</span> <span class="value">${formatDate(quote.rental_start_date)}</span></div>` : ""}
        ${quote.rental_terrain_condition ? `<div><span class="label">${t.rental_terrain}:</span> <span class="value">${terrainLabels[quote.rental_terrain_condition] || quote.rental_terrain_condition}</span></div>` : ""}
        <div><span class="label">${t.rental_foundation}:</span> <span class="value">${quote.rental_special_foundation ? t.rental_yes : t.rental_no}</span></div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">${t.rental_selected_crane}: ${craneName}</div>
      <div class="specs-box">
        <div class="specs-product">${craneName}</div>
        <div class="specs-grid">
          ${lanca ? `<div><span class="label">${t.jib}:</span> <span class="value">${lanca} m</span></div>` : ""}
          ${alturaTorre ? `<div><span class="label">${t.tower_height}:</span> <span class="value">${alturaTorre} m</span></div>` : ""}
          ${cargaMax ? `<div><span class="label">${t.max_load}:</span> <span class="value">${Number(cargaMax).toLocaleString("pt-BR")} kg</span></div>` : ""}
          ${cargaPonta ? `<div><span class="label">${t.tip_load}:</span> <span class="value">${Number(cargaPonta).toLocaleString("pt-BR")} kg</span></div>` : ""}
          ${alturaTrabalho ? `<div><span class="label">${t.working_height}:</span> <span class="value">${alturaTrabalho} m</span></div>` : ""}
        </div>
      </div>
    </div>

    ${services.length > 0 ? `
    <div class="section">
      <div class="section-title">${t.rental_included_services}</div>
      <ul class="services-list">
        ${services.map(s => `<li>${s}</li>`).join("")}
      </ul>
    </div>` : ""}
  </div>

  <!-- PAGE 2: Cost Breakdown + Conditions + Signatures -->
  <div class="content-page final-page">
    <div>
    <div class="section">
      <div class="section-title">${t.rental_cost_breakdown}</div>
      <table class="cost-table">
        <thead>
          <tr>
            <th>${t.description}</th>
            <th class="right">${t.total}</th>
          </tr>
        </thead>
        <tbody>
          ${hideUnitPrices ? "" : `
            <tr>
              <td>${t.rental_monthly_value} (${formatCurrency(monthlyValue)} × ${months} ${t.rental_months})</td>
              <td class="right">${formatCurrency(rentalSubtotal)}</td>
            </tr>
            <tr class="subtotal-row">
              <td>${t.rental_monthly_subtotal}</td>
              <td class="right">${formatCurrency(rentalSubtotal)}</td>
            </tr>
            ${mobilization > 0 ? `<tr><td>${t.rental_mobilization}</td><td class="right">${formatCurrency(mobilization)}</td></tr>` : ""}
            ${demobilization > 0 ? `<tr><td>${t.rental_demobilization}</td><td class="right">${formatCurrency(demobilization)}</td></tr>` : ""}
            ${freight > 0 ? `<tr><td>${t.rental_freight_cost}</td><td class="right">${formatCurrency(freight)}</td></tr>` : ""}
            ${assembly > 0 ? `<tr><td>${t.rental_assembly}</td><td class="right">${formatCurrency(assembly)}</td></tr>` : ""}
            ${disassembly > 0 ? `<tr><td>${t.rental_disassembly}</td><td class="right">${formatCurrency(disassembly)}</td></tr>` : ""}
            ${additionalCosts > 0 ? `<tr class="subtotal-row"><td>${t.rental_additional_costs}</td><td class="right">${formatCurrency(additionalCosts)}</td></tr>` : ""}
            <tr class="subtotal-row">
              <td>${t.rental_subtotal_general}</td>
              <td class="right">${formatCurrency(subtotalGeneral)}</td>
            </tr>
            ${taxPercent > 0 ? `
            <tr>
              <td>${t.rental_tax} (${Number(taxPercent).toFixed(1)}%)</td>
              <td class="right">${formatCurrency(taxValue)}</td>
            </tr>` : ""}
          `}
          <tr class="total-row">
            <td>${t.rental_total}</td>
            <td class="right">${formatCurrency(total)}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="section conditions">
      <div class="section-title">${t.conditions}</div>
      <div class="conditions-grid">
        <div><span class="label">${t.currency_label}:</span> <span class="value">${quote.currency}</span></div>
        <div><span class="label">${t.validity_label}:</span> <span class="value">${quote.validity_days} ${t.days}</span></div>
        ${quote.payment_terms ? `<div><span class="label">${t.payment}:</span> <span class="value">${quote.payment_terms}</span></div>` : ""}
        ${quote.freight_terms ? `<div><span class="label">${t.freight}:</span> <span class="value">${quote.freight_terms}</span></div>` : ""}
      </div>
      ${buildPaymentTopicsHTML(quote, lang)}
      ${quote.notes ? `<div style="margin-top:6px"><span class="label">${t.notes}:</span> <div class="value" style="white-space:pre-line">${quote.notes}</div></div>` : ""}
    </div>

    <div class="section">
      <div class="section-title">${lang === "en" ? "PROPOSAL VALIDITY" : "VALIDADE DA PROPOSTA"}</div>
      <p style="font-size: 10px; line-height: 1.6;">
        ${lang === "en"
          ? `This proposal is valid for <strong>${quote.validity_days} days</strong> from ${validityFromText(quote, "en", formatDate)}, expiring on <strong>${formatDate(validityDate.toISOString())}</strong>.`
          : `Esta proposta é válida por <strong>${quote.validity_days} dias</strong> a contar ${validityFromText(quote, "pt", formatDate)}, expirando em <strong>${formatDate(validityDate.toISOString())}</strong>.`
        }
      </p>
    </div>

    <div class="signature" style="margin-top: 30px;">
      <div style="text-align: center; width: 220px;">
        <div style="border-top: 1px solid #333; padding-top: 6px; font-size: 10px; font-weight: 600;">${companyName}</div>
        <div style="font-size: 9px; color: #666; margin-top: 2px;">${lang === "en" ? "Supplier" : "Fornecedor"}</div>
      </div>
      <div style="text-align: center; width: 220px;">
        <div style="border-top: 1px solid #333; padding-top: 6px; font-size: 10px; font-weight: 600;">${client?.razao_social || (lang === "en" ? "Client" : "Cliente")}</div>
        <div style="font-size: 9px; color: #666; margin-top: 2px;">${lang === "en" ? "Client" : "Cliente"}</div>
      </div>
    </div>

    <div style="text-align: center; margin-top: 20px; font-size: 9px; color: #555; font-style: italic;">
      ${lang === "en"
        ? "In agreement with the proposal presented above, we give our acceptance on the date ___/___/______."
        : "Em acordo com a proposta acima apresentada, damos nosso aceite na data ___/___/______."}
    </div>

    ${creator?.name ? `<div style="text-align: center; margin-top: 12px; font-size: 10px; color: #333;">
      <strong>${lang === "en" ? "Salesperson" : "Vendedor"}:</strong> ${creator.name}
    </div>` : ""}

    ${buildRevisionHistoryHTML(quote, lang)}
    </div>

    <div class="footer" style="margin-top: auto;">
      <div class="company-legal">${co.razao_social || companyName}</div>
      ${co.cnpj ? `CNPJ: ${co.cnpj}` : ""}${co.address ? ` · ${co.address}` : ""}
      <div class="footer-logos">
        <img src="${YELUM_LOGO_URL}" alt="Yelum Seguradora" />
        <img src="${CREA_LOGO_URL}" alt="CREA-GO" />
      </div>
    </div>
  </div>

  <!-- CONTRACAPA -->
  <div class="backcover-page" style="page-break-before: always;">
    <img src="${PDF_BACKCOVER_URL}" class="cover-bg-img" alt="Contracapa" />
  </div>
</body>
</html>`;
}
// ════════════════════════════════════════════════════════════════════════════
// PROPOSTA DE SERVIÇO (quote_type = 'servico') — modelo TECSU, formato carta.
// Os textos vêm de quotes.service_data; as linhas de preço, de quote_items.
// Tudo que o usuário digita passa por svcEsc (nada vira HTML solto).
// ════════════════════════════════════════════════════════════════════════════
const SVC_TZ = "America/Sao_Paulo";
const SVC_MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

// Validade (todos os modelos de PDF; fica aqui para os testes que recortam este trecho):
// "a contar da data de emissão (18/08/2026)" ou, se a proposta foi revisada, "a contar da Rev. 2 (24/11/2026)".
function validityFromText(quote: any, lang: string, fmt: (iso: string) => string): string {
  const rev = Number(quote.__revision_number) || 0;
  const base = quote.__validity_base || quote.created_at;
  if (rev > 0 && base !== quote.created_at) {
    return lang === "en" ? `revision ${rev} (${fmt(base)})` : `da Rev. ${rev} (${fmt(base)})`;
  }
  return lang === "en" ? `the date of issue (${fmt(quote.created_at)})` : `da data de emissão (${fmt(quote.created_at)})`;
}

function svcEsc(s: unknown): string {
  return String(s ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

/** Texto livre → parágrafos (linha em branco) e <br> (quebra simples). */
function svcParas(text: unknown): string {
  return String(text ?? "")
    .split(/\n{2,}/).map((p) => p.trim()).filter(Boolean)
    .map((p) => `<p>${svcEsc(p).replace(/\n/g, "<br>")}</p>`)
    .join("");
}

function svcBullets(list: unknown): string {
  const arr = (Array.isArray(list) ? list : []).map((x) => String(x ?? "").trim()).filter(Boolean);
  return arr.length ? `<ul>${arr.map((x) => `<li>${svcEsc(x)}</li>`).join("")}</ul>` : "";
}

/** Dia/mês/ano no fuso de Brasília (datas não podem "andar" um dia por causa do UTC). */
function svcYmd(iso: string): { y: number; m: number; d: number } {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone: SVC_TZ, year: "numeric", month: "2-digit", day: "2-digit" })
    .format(new Date(iso)).split("-").map(Number);
  return { y, m, d };
}
const svcPad = (n: number) => String(n).padStart(2, "0");
const svcLongDate = (iso: string) => { const { y, m, d } = svcYmd(iso); return `${d} de ${SVC_MONTHS[m - 1]} de ${y}`; };
const svcShortDate = (iso: string) => { const { y, m, d } = svcYmd(iso); return `${svcPad(d)}/${svcPad(m)}/${y}`; };
function svcAddDaysShort(iso: string, days: number): string {
  const { y, m, d } = svcYmd(iso);
  const t = new Date(Date.UTC(y, m - 1, d + days));
  return `${svcPad(t.getUTCDate())}/${svcPad(t.getUTCMonth() + 1)}/${t.getUTCFullYear()}`;
}
const svcMoney = (v: number) => "R$ " + Number(v).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function svcContactLine(co: any): string {
  return [
    co?.razao_social || co?.company_name,
    co?.cnpj ? `CNPJ ${co.cnpj}` : "",
    co?.address,
    co?.phone ? `Tel. ${co.phone}` : "",
    co?.email,
  ].filter(Boolean).join(" · ");
}

/** Rodapé que o PDFShift repete em todas as páginas (com numeração). */
function serviceFooterHtml(company: any): string {
  return `<div style="width:100%;font-size:7.5pt;color:#777;text-align:center;font-family:Helvetica,Arial,sans-serif;padding:0 15mm;">${svcEsc(svcContactLine(company))}<br>Página {{page}} de {{total}}</div>`;
}

/** Estilo comum das propostas em formato carta (serviço e locação). */
const SVC_BASE_CSS = `
  @page { size: A4; margin: 18mm 15mm 22mm 15mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: 'Segoe UI', Arial, sans-serif; font-size: 10pt; color: #1a1a1a; line-height: 1.5; }
  @media screen { body { padding: 64px 15mm 24px; max-width: 210mm; margin: 0 auto; } }
  .print-toolbar { position: fixed; top: 0; left: 0; right: 0; z-index: 9999; background: #0047AB; color: #fff; padding: 12px 24px;
    display: flex; align-items: center; justify-content: center; gap: 16px; font-size: 14px; box-shadow: 0 2px 8px rgba(0,0,0,.2); }
  .print-toolbar button { background: #fff; color: #0047AB; border: none; padding: 8px 24px; border-radius: 6px; font-size: 14px; font-weight: 600; cursor: pointer; }
  .print-toolbar p { margin: 0; opacity: .85; font-size: 12px; }
  @media print { .print-toolbar { display: none !important; } body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }

  .letterhead { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; border-bottom: 3px solid #0047AB; padding-bottom: 10px; margin-bottom: 14px; }
  .letterhead img { height: 46px; width: auto; margin-bottom: 4px; }
  .co-name { font-size: 17pt; font-weight: 700; color: #0047AB; letter-spacing: .5px; line-height: 1.15; }
  .co-sub { font-size: 8.5pt; color: #666; }
  .doc-id { text-align: right; font-size: 9pt; color: #555; }
  .doc-id strong { display: block; font-size: 13pt; color: #0047AB; }

  .place { margin: 12px 0; }
  .addressee { margin: 8px 0 12px; line-height: 1.45; }
  .addressee .client { font-weight: 700; text-transform: uppercase; }
  .subject { margin: 10px 0; padding: 8px 10px; background: #f0f4fa; border-left: 3px solid #0047AB; }

  h2 { font-size: 11pt; color: #0047AB; text-transform: uppercase; margin: 18px 0 6px; padding-bottom: 3px; border-bottom: 1px solid #d5dce8; page-break-after: avoid; }
  h3 { font-size: 10pt; margin: 10px 0 4px; page-break-after: avoid; }
  p { margin: 4px 0; text-align: justify; }
  p.small { font-size: 8.5pt; color: #555; }
  ul { margin: 4px 0 4px 18px; padding: 0; }
  li { margin: 3px 0; text-align: justify; }

  table { border-collapse: collapse; width: 100%; }
  table.kv { margin: 6px 0; font-size: 9.5pt; }
  table.kv td { padding: 2px 8px 2px 0; vertical-align: top; }
  table.kv td:first-child { width: 36%; color: #555; font-weight: 600; }
  table.items { margin: 8px 0; font-size: 9pt; }
  table.items thead { display: table-header-group; }
  table.items th { background: #0047AB; color: #fff; padding: 6px 8px; text-align: left; font-weight: 600; font-size: 8.5pt; }
  table.items td { padding: 6px 8px; border-bottom: 1px solid #dde3ee; vertical-align: top; }
  table.items tr { page-break-inside: avoid; }
  table.items .num { text-align: right; white-space: nowrap; }
  table.items .note { color: #555; font-size: 8pt; font-style: italic; margin-top: 2px; }
  table.items .opt { font-size: 7.5pt; font-weight: 700; color: #0047AB; white-space: nowrap; }
  table.items tr.total-row td { background: #e8eef7; font-weight: 700; border-bottom: none; }

  .closing { margin-top: 18px; }
  .sig { margin-top: 26px; page-break-inside: avoid; }
  .sig .name { font-weight: 700; }
  .accept { margin-top: 26px; border: 1px solid #0047AB; padding: 12px 14px; page-break-inside: avoid; }
  .accept h2 { margin-top: 0; }
  .accept .line { border-top: 1px solid #333; width: 62%; margin-top: 38px; padding-top: 4px; font-weight: 600; }
  .accept .fill { margin-top: 8px; color: #333; }
  .endcontact { margin-top: 18px; padding-top: 6px; border-top: 1px solid #ccc; font-size: 7.5pt; color: #777; text-align: center; }
`;

function generateServiceHTML(quote: any, items: any[], creator: any, company: any, opts: { forPdf: boolean }): string {
  const sd = quote.service_data || {};
  const co = company || {};
  const client = quote.clients || {};
  const hidePrices = !!quote.hide_unit_prices;
  const companyName = co.company_name || co.razao_social || "";
  const clientName = client.razao_social || client.nome_fantasia || "-";
  const revision = quote.__revision_number ?? 0;
  const statusLabel = quote.status === "cancelled" ? `Cancelada · Rev. ${revision}` : `Rev. ${revision}`;
  const issueCity = sd.issue_city || "";
  const issuedAt = quote.created_at;
  const validityDays = Number(quote.validity_days) || 30;

  // ── tabela de preços ────────────────────────────────────────────────────
  let fixedTotal = 0;
  let hasMeasured = false;
  const rows = (items || []).map((it: any, i: number) => {
    const optional = !!it.is_optional;
    const qty = Number(it.quantity) || 0;
    const price = Number(it.unit_price) || 0;
    const line = qty > 0 ? Math.round(qty * price * 100) / 100 : 0;
    if (!optional && qty > 0) fixedTotal += line;
    if (!optional && qty <= 0) hasMeasured = true;
    const desc = `${svcEsc(it.product_name)}${optional ? ` <span class="opt">(OPCIONAL)</span>` : ""}${it.notes ? `<div class="note">${svcEsc(it.notes).replace(/\n/g, "<br>")}</div>` : ""}`;
    return `<tr>
      <td>2.${i + 1}</td>
      <td class="num">${qty > 0 ? svcPad(qty) : ""}</td>
      <td>${svcEsc(it.unit || "Vb")}</td>
      <td>${desc}</td>
      ${hidePrices ? "" : `<td class="num">${svcMoney(price)}</td><td class="num">${qty > 0 ? svcMoney(line) : ""}</td>`}
    </tr>`;
  }).join("");
  fixedTotal = Math.round(fixedTotal * 100) / 100;

  const priceTable = `
    <table class="items">
      <thead><tr>
        <th>Item</th><th class="num">Quant.</th><th>Unid.</th><th>Descrição do serviço</th>
        ${hidePrices ? "" : `<th class="num">Preço unitário</th><th class="num">Valor do item</th>`}
      </tr></thead>
      <tbody>
        ${rows}
        ${!hidePrices && fixedTotal > 0 ? `<tr class="total-row"><td colspan="5">Total dos itens com quantidade definida</td><td class="num">${svcMoney(fixedTotal)}</td></tr>` : ""}
      </tbody>
    </table>
    ${hasMeasured ? `<p class="small">Os itens sem quantidade são cobrados sob medição, conforme a execução, pelo preço unitário indicado.</p>` : ""}`;

  const kvTable = (list: any) => {
    const arr = (Array.isArray(list) ? list : []).filter((x: any) => x && (String(x.label || "").trim() || String(x.value || "").trim()));
    return arr.length
      ? `<table class="kv">${arr.map((x: any) => `<tr><td>${svcEsc(x.label)}</td><td>${svcEsc(x.value)}</td></tr>`).join("")}</table>`
      : "";
  };

  const finalSections = (Array.isArray(sd.final_sections) ? sd.final_sections : [])
    .filter((s: any) => s && (String(s.title || "").trim() || String(s.text || "").trim()))
    .map((s: any, i: number) => `<h3>6.${i + 1}. ${svcEsc(s.title)}</h3>${svcParas(s.text)}`)
    .join("");

  const inclusions = svcBullets(sd.inclusions);
  const clientResp = svcBullets(sd.client_responsibilities);
  const companyResp = svcBullets(sd.company_responsibilities);
  const payment = svcParas(sd.payment_text);

  // Seções numeradas só aparecem se tiverem conteúdo; a numeração acompanha o que aparece
  let n = 0;
  const sec = (title: string, body: string) => (body ? `<h2>${++n}. ${title}</h2>${body}` : "");

  const objectBody = `${svcParas(sd.object_text)}${kvTable(sd.equipment)}${
    kvTable(sd.site_features) ? `<h3>Características da obra</h3>${kvTable(sd.site_features)}` : ""}`;

  const body = [
    sec("OBJETO", objectBody),
    sec("CONDIÇÕES COMERCIAIS",
      `${priceTable}${inclusions ? `<h3>Inclusos nas condições comerciais</h3>${inclusions}` : ""}${
        quote.notes ? `<h3>Observações</h3>${svcParas(quote.notes)}` : ""}`),
    sec("CONDIÇÕES DE PAGAMENTO", payment),
    sec("RESPONSABILIDADES DA CONTRATANTE", clientResp),
    sec("RESPONSABILIDADES DA CONTRATADA", companyResp),
    sec("CONSIDERAÇÕES FINAIS", finalSections),
    sec("VALIDADE",
      `<p>Mantemos a validade dos termos desta proposta por <strong>${validityDays} dias</strong> a contar ${validityFromText(quote, "pt", svcShortDate)}, até <strong>${svcAddDaysShort(quote.__validity_base || issuedAt, validityDays)}</strong>.</p>`),
  ].join("");

  const signerName = sd.signer_name || co.representante_nome || creator?.name || "";
  const signerRole = sd.signer_role || co.representante_cargo || "";

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Proposta ${svcEsc(quote.quote_number)}</title>
<style>
${SVC_BASE_CSS}
</style>
</head>
<body>
  ${opts.forPdf ? "" : `<div class="print-toolbar"><button onclick="window.print()">📄 Salvar como PDF</button><p>Clique no botão e escolha "Salvar como PDF" como destino da impressora</p></div>`}

  <div class="letterhead">
    <div>
      ${co.logo_url ? `<img src="${svcEsc(co.logo_url)}" alt="">` : ""}
      <div class="co-name">${svcEsc(companyName)}</div>
      ${co.razao_social && co.razao_social !== companyName ? `<div class="co-sub">${svcEsc(co.razao_social)}</div>` : ""}
      ${co.crea_registration ? `<div class="co-sub">${svcEsc(co.crea_registration)}</div>` : ""}
    </div>
    <div class="doc-id"><strong>Proposta ${svcEsc(quote.quote_number)}</strong>${svcEsc(statusLabel)}</div>
  </div>

  <div class="place">${issueCity ? `${svcEsc(issueCity)}, ` : ""}${svcLongDate(issuedAt)}</div>

  <div class="addressee">
    À<br>
    <span class="client">${svcEsc(clientName)}</span><br>
    ${quote.project_name ? `${svcEsc(quote.project_name)}${quote.project_location ? `, ${svcEsc(quote.project_location)}` : ""}<br>` : ""}
    ${sd.attention ? `Att. ${svcEsc(sd.attention)}<br>` : ""}
  </div>

  <div class="subject"><strong>ASSUNTO:</strong> Proposta ${svcEsc(quote.quote_number)}${sd.subject ? ` — ${svcEsc(sd.subject)}` : ""}.</div>

  <p>Prezados,</p>
  ${svcParas(sd.intro)}

  ${body}

  <div class="closing">${svcParas(sd.closing_text)}</div>

  <div class="sig">
    <p>Atenciosamente,</p>
    <p style="margin-top:26px"><span class="name">${svcEsc(signerName)}</span><br>
    ${signerRole ? `${svcEsc(signerRole)}<br>` : ""}${svcEsc(co.razao_social || companyName)}</p>
  </div>

  <div class="accept">
    <h2>ACEITE DA PROPOSTA</h2>
    ${svcParas(sd.acceptance_text)}
    <div class="line">Pela ${svcEsc(clientName)}</div>
    <div class="fill">Nome:</div>
    <div class="fill">Cargo:</div>
    <div class="fill">Data: ____/____/________</div>
  </div>

  ${opts.forPdf ? "" : `<div class="endcontact">${svcEsc(svcContactLine(co))}</div>`}
</body>
</html>`;
}

// ════════════════════════════════════════════════════════════════════════════
// PROPOSTA DE LOCAÇÃO DETALHADA (quote_type = 'locacao' e service_data.kind = 'locacao')
// Formato carta, com o quadro de preços por equipamento: locação de bens móveis e serviços de
// mão-de-obra em linhas separadas. Linha sem valor NÃO aparece. Os textos vêm de quotes.service_data.
// A conta repete a de src/lib/rentalProposal.ts (a função de borda não importa código do app);
// um teste compara as duas.
// ════════════════════════════════════════════════════════════════════════════
const rpR2 = (n: number) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;
const rpShown = (l: any): boolean => !!l && !!l.enabled && Number(l.unit_price) > 0;
const rpQty = (l: any, months: number): number => {
  const q = l?.follows_months ? Number(months) : Number(l?.quantity);
  return q > 0 ? q : 0;
};
const rpValue = (l: any, months: number): number => (rpShown(l) ? rpR2(rpQty(l, months) * Number(l.unit_price)) : 0);
const rpGroup = (sd: any, group: string): any[] =>
  (Array.isArray(sd?.lines) ? sd.lines : []).filter((l: any) => l && l.group === group && rpShown(l));
const rpGroupTotal = (lines: any[], months: number): number => rpR2(lines.reduce((s, l) => s + rpValue(l, months), 0));

/** Data "AAAA-MM-DD" (sem horário) → dd/mm/aaaa, sem passar pelo fuso horário. */
function rpDateOnly(s: unknown): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s ?? ""));
  return m ? `${m[3]}/${m[2]}/${m[1]}` : "";
}

const rpNum = (n: unknown) => Number(n).toLocaleString("pt-BR");

/** Mesma imagem de capa da proposta de venda. */
const RP_COVER_URL = "https://untvhsyorhojoviyplax.supabase.co/storage/v1/object/public/logos/pdf-cover.jpg";

const RP_LOGO_URL = "https://untvhsyorhojoviyplax.supabase.co/storage/v1/object/public/logos/soima-logo.webp";

/** A capa, o logo e a marca d'água são da SOIMA: outra empresa emitente (ex.: Dacrom) não os recebe. */
function rpIsSoima(co: any): boolean {
  return /so[ií]ma/i.test(`${co?.slug || ""} ${co?.company_name || ""} ${co?.razao_social || ""}`);
}

/** Textos do canto da capa. */
function rpCoverLines(quote: any): string[] {
  const client = quote.clients || {};
  return [
    `Proposta nº ${quote.quote_number}`,
    client.razao_social || client.nome_fantasia || "",
    [client.cidade, client.estado].filter(Boolean).join("/"),
    `Emitida em: ${svcShortDate(quote.created_at)}`,
  ].filter(Boolean);
}

function generateRentalProposalHTML(quote: any, items: any[], creator: any, company: any, opts: { forPdf: boolean }): string {
  const sd = quote.service_data || {};
  const co = company || {};
  const client = quote.clients || {};
  const hidePrices = !!quote.hide_unit_prices;
  const companyName = co.company_name || co.razao_social || "";
  const clientName = client.razao_social || client.nome_fantasia || "-";
  const revision = quote.__revision_number ?? 0;
  const statusLabel = quote.status === "cancelled" ? `Cancelada · Rev. ${revision}` : `Rev. ${revision}`;
  const issuedAt = quote.created_at;
  const validityDays = Number(quote.validity_days) || 30;
  const months = Number(quote.rental_duration_months) || 0;
  // Empresas SOIMA: capa, logo no topo (no lugar do nome grande) e o símbolo bem claro no fundo de cada página
  const isSoima = rpIsSoima(co);
  const soimaLogo = isSoima && !co.logo_url;

  // ── quadro de preços ────────────────────────────────────────────────────
  const ebl = rpGroup(sd, "ebl");
  const cmo = rpGroup(sd, "cmo");
  const eblTotal = rpGroupTotal(ebl, months);
  const cmoTotal = rpGroupTotal(cmo, months);
  const subtotal = rpR2(eblTotal + cmoTotal);
  const discountPercent = Number(quote.discount_percent) || 0;
  const discount = rpR2(subtotal * (discountPercent / 100));
  const afterDiscount = rpR2(subtotal - discount);
  const taxPercent = Number(quote.rental_tax_percent) || 0;
  const tax = rpR2(afterDiscount * (taxPercent / 100));
  const total = rpR2(afterDiscount + tax);

  let n = 0;
  const sec = (title: string, body: string) => (body ? `<h2>${++n}. ${svcEsc(title)}</h2>${body}` : "");
  const olist = (list: unknown) => {
    const arr = (Array.isArray(list) ? list : []).map((x) => String(x ?? "").trim()).filter(Boolean);
    return arr.length ? `<ol>${arr.map((x) => `<li>${svcEsc(x).replace(/\n/g, "<br>")}</li>`).join("")}</ol>` : "";
  };

  const gruaItem = (items || []).find((i: any) => i.product_category === "grua");
  const craneName = gruaItem?.product_name || "";

  // 1. Equipamento
  const kv = (rows: Array<[string, string]>) => {
    const arr = rows.filter(([l, v]) => String(l).trim() && String(v ?? "").trim());
    return arr.length ? `<table class="kv">${arr.map(([l, v]) => `<tr><td>${svcEsc(l)}</td><td>${svcEsc(v)}</td></tr>`).join("")}</table>` : "";
  };
  const g = (v: unknown, unit: string) => (Number(v) > 0 ? `${rpNum(v)} ${unit}` : "");
  const equipmentRows: Array<[string, string]> = [
    ["Equipamento", craneName],
    ["Período da locação", months > 0 ? `${months} ${months === 1 ? "mês" : "meses"}` : ""],
    ["Início previsto", rpDateOnly(quote.rental_start_date)],
    ["Comprimento da lança", g(quote.grua_lanca_m, "m")],
    ["Altura da torre", g(quote.grua_altura_torre_m, "m")],
    ["Altura de trabalho", g(quote.grua_altura_trabalho_m, "m")],
    ["Capacidade máxima de carga", g(quote.grua_carga_maxima_kg, "kg")],
    ["Carga na ponta da lança", g(quote.grua_carga_ponta_kg, "kg")],
    ...((Array.isArray(sd.equipment) ? sd.equipment : []) as any[])
      .filter((x) => x && (String(x.label || "").trim() && String(x.value || "").trim()))
      .map((x): [string, string] => [String(x.label), String(x.value)]),
  ];
  const safety = svcBullets(sd.safety_devices);
  const equipmentBody = `${kv(equipmentRows)}${safety ? `<h3>Dispositivos de segurança</h3>${safety}` : ""}`;

  // 2. Quadro resumo de preços (a numeração da seção é a dos itens: 2.1, 2.2...)
  const priceSectionNumber = n + (equipmentBody ? 2 : 1);
  let itemNo = 0;
  const priceRows = (lines: any[]) => lines.map((l) => {
    const qty = rpQty(l, months);
    const price = Number(l.unit_price) || 0;
    itemNo += 1;
    const desc = `${svcEsc(l.description)}${l.note ? `<div class="note">${svcEsc(l.note).replace(/\n/g, "<br>")}</div>` : ""}`;
    return `<tr>
      <td>${priceSectionNumber}.${itemNo}</td>
      <td class="num">${qty > 0 ? rpNum(qty) : ""}</td>
      <td>${svcEsc(l.unit || "Vb")}</td>
      <td>${desc}</td>
      ${hidePrices ? "" : `<td class="num">${svcMoney(price)}</td><td class="num">${qty > 0 ? svcMoney(rpValue(l, months)) : ""}</td>`}
    </tr>`;
  }).join("");

  const groupTable = (title: string, lines: any[], groupTotal: number) => {
    if (!lines.length) return "";
    return `
    <table class="items">
      <thead><tr>
        <th>Item</th><th class="num">Quant.</th><th>Unid.</th><th>${svcEsc(title)}</th>
        ${hidePrices ? "" : `<th class="num">Valor unitário</th><th class="num">Valor total</th>`}
      </tr></thead>
      <tbody>
        ${priceRows(lines)}
        ${hidePrices ? "" : `<tr class="total-row"><td colspan="5">Total — ${svcEsc(title.toLowerCase())}</td><td class="num">${svcMoney(groupTotal)}</td></tr>`}
      </tbody>
    </table>`;
  };

  const totalsRows = (() => {
    const out: string[] = [];
    if (!hidePrices && (ebl.length || cmo.length)) {
      out.push(`<tr><td>Valor total estimado por equipamento</td><td class="num">${svcMoney(subtotal)}</td></tr>`);
      if (discountPercent > 0) {
        out.push(quote.hide_discount_value
          ? `<tr><td>Desconto aplicado</td><td class="num"></td></tr>`
          : `<tr><td>Desconto (${rpNum(discountPercent)}%)</td><td class="num">- ${svcMoney(discount)}</td></tr>`);
      }
      if (taxPercent > 0) out.push(`<tr><td>Impostos (${rpNum(taxPercent)}%)</td><td class="num">+ ${svcMoney(tax)}</td></tr>`);
    }
    if (ebl.length || cmo.length) out.push(`<tr class="grand"><td>VALOR TOTAL DA PROPOSTA</td><td class="num">${svcMoney(total)}</td></tr>`);
    return out.length ? `<table class="totals">${out.join("")}</table>` : "";
  })();

  const priceBody = `${groupTable("Locação de bens móveis", ebl, eblTotal)}${groupTable("Serviços de mão-de-obra", cmo, cmoTotal)}${totalsRows}${
    sd.freight_note ? `<p class="small">${svcEsc(sd.freight_note)}</p>` : ""}`;

  // Pagamento (da etapa Comercial)
  const paymentItems = (Array.isArray(quote.payment_terms_items) ? quote.payment_terms_items : [])
    .map((x: any) => String(x?.text ?? "").trim()).filter(Boolean);
  const paymentBody = `${paymentItems.length ? olist(paymentItems) : ""}${
    quote.payment_terms && !paymentItems.length ? svcParas(quote.payment_terms) : ""}${
    quote.freight_terms ? `<h3>Frete</h3>${svcParas(quote.freight_terms)}` : ""}`;

  // Manutenção corretiva fora do horário comercial: tabelas de valor por hora, com campo de adesão
  const nightTable = (group: string, title: string) => {
    const lines = rpGroup(sd, group);
    if (!lines.length) return "";
    const box = `<span class="box"></span>`;
    return `<h3>${svcEsc(title)}</h3>
    <table class="items night">
      <thead><tr><th>Descrição</th>${hidePrices ? "" : `<th class="num">Valor por hora</th>`}<th class="adh">Adesão</th></tr></thead>
      <tbody>${lines.map((l) => `<tr><td>${svcEsc(l.description)}</td>${hidePrices ? "" : `<td class="num">${svcMoney(Number(l.unit_price))}</td>`}<td class="adh">${box} Sim &nbsp; ${box} Não</td></tr>`).join("")}</tbody>
    </table>`;
  };
  const night17 = nightTable("night17", "Manutenção corretiva após as 17:00 e até as 22:00");
  const night22 = nightTable("night22", "Manutenção corretiva após as 22:00 e até as 6:00");
  const hasCorrective = !!(night17 || night22) || cmo.some((l) => /^(maintenance_monthly|corrective_)/.test(String(l.key || "")));
  const correctiveBody = night17 || night22 || hasCorrective
    ? `${night17}${night22}${hasCorrective ? svcBullets(sd.corrective_notes) : ""}`
    : "";

  const sections = (Array.isArray(sd.sections) ? sd.sections : [])
    .filter((s: any) => s && s.enabled !== false && Array.isArray(s.items) && s.items.some((x: any) => String(x ?? "").trim()));

  const body = [
    sec("EQUIPAMENTO", equipmentBody),
    sec("QUADRO RESUMO DE PREÇOS", priceBody),
    sec("CONDIÇÕES DE PAGAMENTO", paymentBody),
    sec("SEGURO", svcBullets(sd.insurance)),
    sec("NÃO INCLUSO", svcBullets(sd.not_included)),
    sec("INCLUSO", svcBullets(sd.included)),
    sec("MANUTENÇÃO CORRETIVA", correctiveBody),
    sec("OBSERVAÇÕES DO QUADRO DE PREÇOS", `${olist(sd.observations)}${quote.notes ? `<h3>Observações adicionais</h3>${svcParas(quote.notes)}` : ""}`),
    ...sections.map((s: any) => sec(String(s.title || "").trim().toUpperCase() || "CONDIÇÕES", olist(s.items))),
    sec("VALIDADE",
      `<p>Mantemos a validade dos termos desta proposta por <strong>${validityDays} dias</strong> a contar ${validityFromText(quote, "pt", svcShortDate)}, até <strong>${svcAddDaysShort(quote.__validity_base || issuedAt, validityDays)}</strong>, ou de acordo com a disponibilidade do equipamento.</p>`),
  ].join("");

  const signerName = sd.signer_name || co.representante_nome || creator?.name || "";
  const signerRole = sd.signer_role || co.representante_cargo || "";
  const issueCity = sd.issue_city || "";

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Proposta ${svcEsc(quote.quote_number)}</title>
<style>
${SVC_BASE_CSS}
  ol { margin: 4px 0 4px 20px; padding: 0; }
  table.totals { margin: 6px 0 4px auto; width: 62%; font-size: 9.5pt; }
  table.totals td { padding: 4px 8px; border-bottom: 1px solid #dde3ee; }
  table.totals td.num { text-align: right; white-space: nowrap; }
  table.items.night td.adh, table.items.night th.adh { text-align: center; white-space: nowrap; width: 26%; }
  .box { display: inline-block; width: 9px; height: 9px; border: 1px solid #333; vertical-align: -1px; margin-right: 3px; }

  /* Locação em preto: o azul fica só no logo */
  body { color: #000; }
  .letterhead { border-bottom-color: #000; }
  .co-name, .doc-id strong, h2, table.items .opt { color: #000; }
  .co-name, .doc-id strong, h2 { font-weight: 800; }
  .co-sub, .doc-id, table.kv td:first-child, table.items .note, p.small { color: #222; }
  .subject { background: #f2f2f2; border-left-color: #000; }
  h2 { border-bottom: 1.5px solid #000; }
  table.items th { background: #e6e6e6; color: #000; font-weight: 800; border-bottom: 1.5px solid #000; }
  table.items td, table.totals td { border-bottom-color: #d4d4d4; }
  table.items tr.total-row td { background: #f2f2f2; }
  table.totals tr.grand td { background: #e6e6e6; color: #000; font-weight: 800; border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; font-size: 10.5pt; }
  .accept { border-color: #000; }
  /* Marca d'água: só o símbolo (a parte esquerda do logo); elemento fixo repete em todas as páginas */
  .rp-mark { position: fixed; left: 50%; top: 50%; width: 110mm; height: 109mm; margin: -54.5mm 0 0 -55mm; overflow: hidden; opacity: .07; z-index: -1; }
  .rp-mark img { display: block; width: 488mm; max-width: none; }
${opts.forPdf || !isSoima ? "" : `
  /* Capa na impressão pelo navegador (no PDF baixado ela é montada à parte, em cover.ts) */
  @page :first { margin: 0; }
  .rp-cover { position: relative; width: 210mm; height: 297mm; overflow: hidden; page-break-after: always; break-after: page; }
  .rp-cover img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .rp-cover div { position: absolute; top: 40px; right: 40px; text-align: right; font-size: 11px; line-height: 1.8; color: #111; }
  @media screen { .rp-cover { max-width: 100%; margin: 0 auto 24px; box-shadow: 0 2px 10px rgba(0,0,0,.2); } }
`}</style>
</head>
<body>
  ${opts.forPdf ? "" : `<div class="print-toolbar"><button onclick="window.print()">📄 Salvar como PDF</button><p>Clique no botão e escolha "Salvar como PDF" como destino da impressora</p></div>`}
  ${opts.forPdf || !isSoima ? "" : `<div class="rp-cover"><img src="${RP_COVER_URL}" alt="Capa"><div>${rpCoverLines(quote).map(svcEsc).join("<br>")}</div></div>`}

  ${isSoima ? `<div class="rp-mark"><img src="${RP_LOGO_URL}" alt=""></div>` : ""}
  <div class="letterhead">
    <div>
      ${co.logo_url ? `<img src="${svcEsc(co.logo_url)}" alt="">` : soimaLogo ? `<img src="${RP_LOGO_URL}" alt="SOIMA">` : ""}
      ${soimaLogo ? "" : `<div class="co-name">${svcEsc(companyName)}</div>`}
      ${co.razao_social && co.razao_social !== companyName ? `<div class="co-sub">${svcEsc(co.razao_social)}</div>` : ""}
      ${co.crea_registration ? `<div class="co-sub">${svcEsc(co.crea_registration)}</div>` : ""}
    </div>
    <div class="doc-id"><strong>Proposta ${svcEsc(quote.quote_number)}</strong>${svcEsc(statusLabel)}</div>
  </div>

  <div class="place">${issueCity ? `${svcEsc(issueCity)}, ` : ""}${svcLongDate(issuedAt)}</div>

  <div class="addressee">
    À<br>
    <span class="client">${svcEsc(clientName)}</span><br>
    ${quote.project_name ? `${svcEsc(quote.project_name)}${quote.project_location ? `, ${svcEsc(quote.project_location)}` : ""}<br>` : ""}
    ${sd.attention ? `Att. ${svcEsc(sd.attention)}<br>` : ""}
  </div>

  <div class="subject"><strong>ASSUNTO:</strong> Proposta ${svcEsc(quote.quote_number)}${sd.subject ? ` — ${svcEsc(sd.subject)}` : ""}.</div>

  <p>Prezados,</p>
  ${svcParas(sd.intro)}

  ${body}

  <div class="sig">
    <p>Atenciosamente,</p>
    <p style="margin-top:26px"><span class="name">${svcEsc(signerName)}</span><br>
    ${signerRole ? `${svcEsc(signerRole)}<br>` : ""}${svcEsc(co.razao_social || companyName)}</p>
  </div>

  <div class="accept">
    <h2>ACEITE DA PROPOSTA</h2>
    ${svcParas(sd.acceptance_text)}
    <div class="line">Pela ${svcEsc(clientName)}</div>
    <div class="fill">Nome:</div>
    <div class="fill">Cargo:</div>
    <div class="fill">Data: ____/____/________</div>
  </div>

  ${opts.forPdf ? "" : `<div class="endcontact">${svcEsc(svcContactLine(co))}</div>`}
</body>
</html>`;
}
