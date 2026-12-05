import { RentalWizardData } from "@/hooks/useRentalWizard";
import {
  USEFUL_HEIGHT_END, USEFUL_HEIGHT_START, equipmentValue, setEquipmentValue, type RentalData,
} from "@/lib/rentalProposal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

/** Dados técnicos que vêm do cadastro da grua. */
export const craneSpecs = (crane: any) => ({
  grua_lanca_m: crane.default_lanca_m ?? null,
  grua_altura_torre_m: crane.default_altura_torre_m ?? null,
  grua_carga_maxima_kg: crane.default_carga_maxima_kg ?? null,
  grua_carga_ponta_kg: crane.default_carga_ponta_kg ?? null,
  grua_altura_trabalho_m: crane.default_altura_trabalho_m ?? null,
});

const NUMBER_FIELDS = [
  { key: "grua_lanca_m", label: "Comprimento da lança (m)" },
  { key: "grua_altura_torre_m", label: "Altura da torre (m)" },
  { key: "grua_altura_trabalho_m", label: "Altura de trabalho (m)" },
  { key: "grua_carga_maxima_kg", label: "Capacidade máxima de carga (kg)" },
  { key: "grua_carga_ponta_kg", label: "Carga na ponta da lança (kg)" },
] as const;

interface Props {
  data: RentalWizardData;
  updateData: (d: Partial<RentalWizardData>) => void;
  updateRental: (d: Partial<RentalData>) => void;
  /** cadastro da grua escolhida (para voltar aos dados originais) */
  crane?: any;
}

export default function RentalCraneSpecs({ data, updateData, updateRental, crane }: Props) {
  const setHeight = (label: string, value: string) =>
    updateRental({ equipment: setEquipmentValue(data.rental.equipment, label, value) });

  return (
    <Card>
      <CardContent className="space-y-3 p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold">Dados do equipamento nesta proposta</p>
            <p className="text-xs text-muted-foreground">
              Ajuste aqui o que for diferente nesta obra. Vale só para esta proposta; o cadastro da grua não muda.
            </p>
          </div>
          {crane && (
            <Button type="button" variant="outline" size="sm" className="ml-auto" onClick={() => updateData(craneSpecs(crane))}>
              Restaurar do cadastro
            </Button>
          )}
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          {NUMBER_FIELDS.map((f) => (
            <div key={f.key} className="space-y-1">
              <Label htmlFor={f.key} className="text-xs">{f.label}</Label>
              <Input
                id={f.key}
                type="number" min="0" step="any"
                value={data[f.key] ?? ""}
                onChange={(e) => updateData({ [f.key]: e.target.value === "" ? null : parseFloat(e.target.value) })}
              />
            </div>
          ))}
          {[USEFUL_HEIGHT_START, USEFUL_HEIGHT_END].map((label) => (
            <div key={label} className="space-y-1">
              <Label htmlFor={`rent-${label}`} className="text-xs">{label}</Label>
              <Input
                id={`rent-${label}`}
                placeholder="Ex: 42 m"
                value={equipmentValue(data.rental.equipment, label)}
                onChange={(e) => setHeight(label, e.target.value)}
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
