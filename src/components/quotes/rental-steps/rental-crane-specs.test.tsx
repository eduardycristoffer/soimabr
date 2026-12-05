import { useEffect } from "react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useRentalWizard, type RentalWizardData } from "@/hooks/useRentalWizard";
import { equipmentValue, setEquipmentValue } from "@/lib/rentalProposal";
import { buildRentalQuotePayload, buildRentalRows } from "@/lib/rentalProposalSave";
import RentalStepCrane from "./RentalStepCrane";
import RentalStepSummary from "./RentalStepSummary";

const cranes = vi.hoisted(() => [
  { id: "g1", nome: "Grua SGT CITY", codigo: "CITY", default_lanca_m: 33, default_altura_torre_m: null, default_altura_trabalho_m: 140, default_carga_maxima_kg: 2000, default_carga_ponta_kg: 800 },
  { id: "g2", nome: "Grua SGT 4010", codigo: "4010", default_lanca_m: 40, default_altura_torre_m: null, default_altura_trabalho_m: 180, default_carga_maxima_kg: 2500, default_carga_ponta_kg: 1000 },
]);

vi.mock("@/integrations/supabase/client", () => {
  const q: any = { select: () => q, eq: () => q, order: async () => ({ data: cranes, error: null }) };
  return { supabase: { from: () => q } };
});

afterEach(cleanup);

let latest: RentalWizardData;

function Wizard({ step }: { step: "crane" | "summary" | "both" }) {
  const w = useRentalWizard();
  latest = w.data;
  useEffect(() => { w.updateData({ project_name: "Obra" }); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      {step !== "summary" && <RentalStepCrane data={w.data} updateData={w.updateData} updateRental={w.updateRental} onNext={() => {}} onPrev={() => {}} />}
      {step !== "crane" && <RentalStepSummary data={w.data} months={w.months} totals={w.totals} onNext={() => {}} onPrev={() => {}} />}
    </>
  );
}

const open = (step: "crane" | "summary" | "both" = "crane") =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <Wizard step={step} />
    </QueryClientProvider>,
  );

const type = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });

describe("dados do equipamento na etapa Grua", () => {
  it("só aparecem depois de escolher a grua, já preenchidos pelo cadastro", async () => {
    open();
    const card = await screen.findByText("Grua SGT CITY");
    expect(screen.queryByLabelText("Altura útil inicial")).not.toBeInTheDocument();
    fireEvent.click(card);
    expect(screen.getByLabelText("Comprimento da lança (m)")).toHaveValue(33);
    expect(screen.getByLabelText("Altura de trabalho (m)")).toHaveValue(140);
  });

  it("o que se ajusta vai para a proposta gravada (colunas, item da grua e características)", async () => {
    open();
    fireEvent.click(await screen.findByText("Grua SGT CITY"));
    type("Comprimento da lança (m)", "30");
    type("Altura útil inicial", "42 m");
    type("Altura útil final", "57 m");

    const payload = buildRentalQuotePayload({ data: latest, detailed: true, discountApproved: true });
    expect(payload.grua_lanca_m).toBe(30);
    expect(payload.service_data.equipment).toEqual(
      expect.arrayContaining([
        { label: "Altura útil inicial", value: "42 m" },
        { label: "Altura útil final", value: "57 m" },
      ]),
    );
    expect(buildRentalRows("q", { data: latest, detailed: true })[0].grua_lanca_m).toBe(30);
  });

  it("clicar de novo na mesma grua não apaga o ajuste; trocar de grua traz o cadastro dela", async () => {
    open();
    fireEvent.click(await screen.findByText("Grua SGT CITY"));
    type("Comprimento da lança (m)", "30");
    fireEvent.click(screen.getByText("Grua SGT CITY"));
    expect(screen.getByLabelText("Comprimento da lança (m)")).toHaveValue(30);

    fireEvent.click(screen.getByText("Grua SGT 4010"));
    expect(screen.getByLabelText("Comprimento da lança (m)")).toHaveValue(40);
  });

  it("“Restaurar do cadastro” volta aos números da grua", async () => {
    open();
    fireEvent.click(await screen.findByText("Grua SGT CITY"));
    type("Altura de trabalho (m)", "60");
    fireEvent.click(screen.getByRole("button", { name: "Restaurar do cadastro" }));
    expect(screen.getByLabelText("Altura de trabalho (m)")).toHaveValue(140);
  });

  it("o Resumo mostra as alturas e as características preenchidas", async () => {
    open("both");
    fireEvent.click(await screen.findByText("Grua SGT CITY"));
    type("Altura útil inicial", "42 m");
    const list = screen.getByLabelText("Características do equipamento");
    expect(within(list).getByText("Altura de trabalho")).toBeInTheDocument();
    expect(within(list).getByText("140 m")).toBeInTheDocument();
    expect(within(list).getByText("Altura útil inicial")).toBeInTheDocument();
    expect(within(list).getByText("42 m")).toBeInTheDocument();
    // linha em branco não aparece
    expect(within(list).queryByText("Altura útil final")).not.toBeInTheDocument();
  });
});

describe("altura útil nas características", () => {
  const list = [{ label: "Fixação", value: "chumbador" }];

  it("recoloca a linha que tinha sido apagada, a final logo depois da inicial", () => {
    const a = setEquipmentValue(list, "Altura útil inicial", "40");
    const b = setEquipmentValue(a, "Altura útil final", "60");
    expect(b.map((x) => x.label)).toEqual(["Altura útil inicial", "Altura útil final", "Fixação"]);
  });

  it("muda a linha existente sem duplicar, mesmo com maiúsculas diferentes", () => {
    const out = setEquipmentValue([{ label: "ALTURA ÚTIL INICIAL ", value: "1" }], "Altura útil inicial", "2");
    expect(out).toHaveLength(1);
    expect(equipmentValue(out, "Altura útil inicial")).toBe("2");
  });
});
