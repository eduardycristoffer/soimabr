// Padrão das novas propostas de locação, salvo no banco pelo próprio usuário (tabela rental_defaults).
import { supabase } from "@/integrations/supabase/client";
import {
  LINE_CATALOG, cityFromAddress, defaultRentalData, normalizeRentalData,
  type RentalCompanyHint, type RentalData, type RentalLine,
} from "@/lib/rentalProposal";

export interface RentalDefaults {
  /** textos, linhas (sem preço) e cláusulas */
  data: RentalData;
  payment_terms_items: Array<{ text: string }>;
}

/**
 * Transforma uma proposta no padrão: guarda textos, itens, ordem e cláusulas, e tira o que é daquele
 * cliente ou daquela obra (preços, quantidades da obra, contato, frete e valores das características).
 */
export function toRentalDefaults(rental: RentalData, lines: RentalLine[], paymentItems: Array<{ text?: string }> = []): RentalDefaults {
  const catalog = new Map(LINE_CATALOG.map((c) => [c.key, c]));
  return {
    data: {
      ...rental,
      attention: "",
      issue_city: "",
      freight_note: "",
      equipment: rental.equipment.filter((e) => e.label.trim()).map((e) => ({ label: e.label, value: "" })),
      lines: lines
        .filter((l) => l.key || l.description.trim())
        .map((l) => ({ ...l, unit_price: 0, quantity: l.key ? catalog.get(l.key)?.quantity ?? 0 : 1 })),
    },
    payment_terms_items: paymentItems.map((x) => ({ text: String(x?.text ?? "").trim() })).filter((x) => x.text),
  };
}

/** Dados iniciais de uma proposta nova a partir do padrão salvo (a cidade vem da empresa emitente). */
export function applyRentalDefaults(saved: RentalDefaults, company?: RentalCompanyHint | null): RentalData {
  const d = normalizeRentalData(saved.data, company);
  return {
    ...d,
    issue_city: cityFromAddress(company?.address),
    signer_name: d.signer_name || company?.representante_nome || "",
    signer_role: d.signer_role || company?.representante_cargo || "",
  };
}

/** Base dos botões "Restaurar": o padrão salvo, se houver; senão o padrão do sistema. */
export const baseRentalData = (saved: RentalDefaults | null | undefined, company?: RentalCompanyHint | null): RentalData =>
  saved ? applyRentalDefaults(saved, company) : defaultRentalData(company);

type Db = { from: (table: string) => any };

/**
 * Lê o padrão salvo. `available: false` = o banco ainda não tem a tabela (o SQL é aplicado à mão),
 * e a tela segue com o padrão do sistema, sem o botão de salvar.
 */
export async function fetchRentalDefaults(db: Db = supabase as unknown as Db): Promise<{ available: boolean; defaults: RentalDefaults | null }> {
  const { data, error } = await db.from("rental_defaults").select("data").eq("id", true).maybeSingle();
  if (error) {
    const msg = String(error.message || "");
    if (error.code === "42P01" || error.code === "PGRST205" || /does not exist|could not find the table/i.test(msg)) {
      return { available: false, defaults: null };
    }
    throw error;
  }
  const saved = data?.data;
  return { available: true, defaults: saved?.data?.kind === "locacao" ? (saved as RentalDefaults) : null };
}

export async function saveRentalDefaults(defaults: RentalDefaults, userId: string, db: Db = supabase as unknown as Db): Promise<void> {
  const { error } = await db
    .from("rental_defaults")
    .upsert({ id: true, data: defaults, updated_by: userId, updated_at: new Date().toISOString() });
  if (error) throw error;
}
