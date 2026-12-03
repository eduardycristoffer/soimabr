import { describe, expect, it } from "vitest";
import { applyRentalDefaults, fetchRentalDefaults, saveRentalDefaults, toRentalDefaults } from "./rentalDefaults";
import { cleanRentalData, defaultRentalData, moveLineInGroup, normalizeRentalData, withLinePrice } from "./rentalProposal";

const proposta = () => {
  const rental = {
    ...defaultRentalData(),
    attention: "Eng. Fulano",
    issue_city: "Anápolis/GO",
    freight_note: "Anápolis x Foz",
    company_slug: "soima-industria",
    signer_name: "José Luiz",
    equipment: [{ label: "Altura útil inicial", value: "42" }, { label: " ", value: "x" }],
    insurance: ["Seguro por conta da locatária."],
  };
  rental.sections = rental.sections.map((s) => (s.title === "Jornadas de trabalho" ? { ...s, enabled: false } : s));
  let lines = withLinePrice(rental.lines, "rent", 23000);
  lines = withLinePrice(lines, "telescoping", 650).map((l) => (l.key === "telescoping" ? { ...l, quantity: 24 } : l));
  return { rental, lines };
};

describe("mover itens do quadro de preços", () => {
  it("sobe e desce só dentro do mesmo quadro", () => {
    const lines = defaultRentalData().lines;
    const cmo = (l: typeof lines) => l.filter((x) => x.group === "cmo").map((x) => x.key);
    const dis = lines.find((l) => l.key === "disassembly")!;
    expect(cmo(moveLineInGroup(lines, dis.id, -1)).slice(0, 2)).toEqual(["disassembly", "assembly"]);
    expect(cmo(moveLineInGroup(lines, dis.id, 1))[2]).toBe("disassembly");
  });

  it("no topo ou no fim do quadro não muda nada (não pula para o outro quadro)", () => {
    const lines = defaultRentalData().lines;
    const first = lines.filter((l) => l.group === "cmo")[0];
    expect(moveLineInGroup(lines, first.id, -1)).toBe(lines);
    expect(moveLineInGroup(lines, "nao-existe", 1)).toBe(lines);
  });
});

describe("cláusula fora da proposta", () => {
  it("continua guardada ao salvar e reabrir", () => {
    const { rental } = proposta();
    const salvo = cleanRentalData(rental);
    const jornada = normalizeRentalData(salvo).sections.find((s) => s.title === "Jornadas de trabalho")!;
    expect(jornada.enabled).toBe(false);
    expect(jornada.items.length).toBeGreaterThan(3);
    expect(normalizeRentalData(salvo).sections.find((s) => s.title === "Períodos e prazos")).not.toHaveProperty("enabled");
  });
});

describe("padrão salvo da locação", () => {
  it("guarda itens, ordem e textos; tira preços e o que é do cliente ou da obra", () => {
    const { rental, lines } = proposta();
    const rent = lines.find((l) => l.key === "rent")!;
    const reordenado = moveLineInGroup(lines, lines.find((l) => l.key === "disassembly")!.id, -1);
    const d = toRentalDefaults(rental, reordenado, [{ text: " 30 dias após a nota " }, { text: "" }]);
    expect(d.data.lines.map((l) => l.key)).toEqual(reordenado.map((l) => l.key));
    expect(d.data.lines.every((l) => l.unit_price === 0)).toBe(true);
    expect(d.data.lines.find((l) => l.key === "telescoping")!.quantity).toBe(0); // 24 m era daquela obra
    expect(d.data.lines.find((l) => l.key === "rent")!.enabled).toBe(rent.enabled);
    expect(d.data.attention).toBe("");
    expect(d.data.freight_note).toBe("");
    expect(d.data.equipment).toEqual([{ label: "Altura útil inicial", value: "" }]);
    expect(d.data.insurance).toEqual(["Seguro por conta da locatária."]);
    expect(d.data.signer_name).toBe("José Luiz");
    expect(d.payment_terms_items).toEqual([{ text: "30 dias após a nota" }]);
  });

  it("proposta nova começa pelo padrão, com a cidade da empresa emitente", () => {
    const { rental, lines } = proposta();
    const d = toRentalDefaults(rental, lines);
    const novo = applyRentalDefaults(d, { slug: "soima-industria", address: "DAIA, Anápolis - GO, 75132-045", representante_nome: "Outra Pessoa" });
    expect(novo.company_slug).toBe("soima-industria");
    expect(novo.issue_city).toBe("Anápolis/GO");
    expect(novo.signer_name).toBe("José Luiz");
    expect(novo.sections.find((s) => s.title === "Jornadas de trabalho")!.enabled).toBe(false);
    expect(new Set(novo.lines.map((l) => l.id)).size).toBe(novo.lines.length);
  });

  const fake = (result: any) => {
    const calls: any[] = [];
    const chain: any = {
      select: () => chain, eq: () => chain, maybeSingle: async () => result,
      upsert: async (row: any) => { calls.push(row); return result; },
    };
    return { db: { from: () => chain }, calls };
  };

  it("banco sem a tabela: segue sem o botão, sem erro", async () => {
    const { db } = fake({ data: null, error: { code: "PGRST205", message: "Could not find the table 'public.rental_defaults'" } });
    expect(await fetchRentalDefaults(db)).toEqual({ available: false, defaults: null });
  });

  it("tabela vazia: botão disponível, usa o padrão do sistema", async () => {
    const { db } = fake({ data: null, error: null });
    expect(await fetchRentalDefaults(db)).toEqual({ available: true, defaults: null });
  });

  it("outro erro não é escondido", async () => {
    const { db } = fake({ data: null, error: { code: "500", message: "rede" } });
    await expect(fetchRentalDefaults(db)).rejects.toMatchObject({ message: "rede" });
  });

  it("salvar grava sempre a mesma linha", async () => {
    const { rental, lines } = proposta();
    const { db, calls } = fake({ error: null });
    await saveRentalDefaults(toRentalDefaults(rental, lines), "u1", db);
    expect(calls[0]).toMatchObject({ id: true, updated_by: "u1" });
  });
});
