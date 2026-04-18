import { SectionBadge } from "@/components/shared/atoms";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatEuro } from "@/lib/calculations";

const chartData = [
  { name: "MP", CRPR: 660000, CPPR: 672000 },
  { name: "MOD", CRPR: 580000, CPPR: 588000 },
  { name: "Fabrication", CRPR: 160000, CPPR: 168000 },
  { name: "Montage", CRPR: 100000, CPPR: 100800 },
];

export function Exemple() {
  return (
    <section id="exemple" className="bg-card py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <SectionBadge>Cas Concret</SectionBadge>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary tracking-tight">
            Exemple Pratique — Société LMB
          </h2>
          <p className="mt-3 text-muted-foreground">
            Production normale : <strong>5 000 moteurs</strong> électriques/mois | Septembre :
            Prévue <strong>4 500</strong> | Réelle <strong>4 200</strong>
          </p>
        </div>

        {/* A */}
        <SubBlock title="A — Standards unitaires par moteur">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Élément</TableHead>
                <TableHead>Quantité Std</TableHead>
                <TableHead>Coût Unitaire Std</TableHead>
                <TableHead className="text-right">Coût Standard Unitaire</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <Tr cells={["Matières premières", "4 kg", "40 €/kg", "160 €"]} />
              <Tr cells={["MOD", "1 h", "140 €/h", "140 €"]} />
              <Tr cells={["Centre Fabrication (1h-machine)", "1 h", "40 €/h", "40 €"]} />
              <Tr cells={["Centre Montage (0,4h-ouvrier)", "0,4 h", "60 €/h", "24 €"]} />
              <Tr bold cells={["TOTAL", "—", "—", "364 €"]} />
            </TableBody>
          </Table>
        </SubBlock>

        {/* B */}
        <SubBlock title="B — Consommations réelles de septembre">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Élément</TableHead>
                <TableHead>Consommation réelle</TableHead>
                <TableHead>Coût unitaire réel</TableHead>
                <TableHead className="text-right">CRPR</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <Tr cells={["MP", "16 500 kg", "40 €/kg", "660 000 €"]} />
              <Tr cells={["MOD", "4 000 h", "145 €/h", "580 000 €"]} />
              <Tr cells={["Fabrication", "4 000 h-machines", "40 €/u", "160 000 €"]} />
              <Tr cells={["Montage", "2 000 h-ouvriers", "50 €/u", "100 000 €"]} />
              <Tr bold cells={["TOTAL", "—", "—", "1 500 000 €"]} />
            </TableBody>
          </Table>
        </SubBlock>

        {/* C */}
        <SubBlock title="C — Tableau comparatif des 3 niveaux">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Éléments</TableHead>
                <TableHead>CRPR</TableHead>
                <TableHead>CPPR</TableHead>
                <TableHead>CPPP</TableHead>
                <TableHead>Écart (CRPR−CPPR)</TableHead>
                <TableHead>Sens</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                ["MP", "660 000 €", "672 000 €", "720 000 €", "−12 000 €", "🟢 Favorable"],
                ["MOD", "580 000 €", "588 000 €", "630 000 €", "−8 000 €", "🟢 Favorable"],
                [
                  "Fabrication",
                  "160 000 €",
                  "168 000 €",
                  "180 000 €",
                  "−8 000 €",
                  "🟢 Favorable",
                ],
                ["Montage", "100 000 €", "100 800 €", "108 000 €", "−800 €", "🟢 Favorable"],
              ].map((c) => (
                <Tr key={c[0]} cells={c} />
              ))}
              <Tr
                bold
                cells={[
                  "TOTAL",
                  "1 500 000 €",
                  "1 528 800 €",
                  "1 638 000 €",
                  "−28 800 €",
                  "🟢 Favorable",
                ]}
              />
            </TableBody>
          </Table>
          <div className="mt-6 rounded-xl bg-success-bg border border-success/30 p-5 text-success">
            <p className="font-semibold text-base">
              Écart Global = 1 500 000 − 1 528 800 = −28 800 € → FAVORABLE ✓
            </p>
            <p className="mt-1 text-sm opacity-90">
              L'entreprise a consommé moins de ressources que la norme préétablie.
            </p>
          </div>
        </SubBlock>

        {/* D */}
        <SubBlock title="D — Comparaison CRPR vs CPPR par élément">
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" stroke="#64748B" fontSize={12} />
                <YAxis
                  stroke="#64748B"
                  fontSize={12}
                  tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  formatter={(v: number) => formatEuro(v)}
                  labelStyle={{ color: "#22334D", fontWeight: 600 }}
                />
                <Legend />
                <Bar dataKey="CRPR" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="CPPR" fill="#22334D" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SubBlock>
      </div>
    </section>
  );
}

function SubBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h3 className="text-lg font-semibold text-primary mb-4">{title}</h3>
      <Card className="overflow-hidden p-4 shadow-sm">{children}</Card>
    </div>
  );
}

function Tr({ cells, bold }: { cells: (string | number)[]; bold?: boolean }) {
  return (
    <TableRow className={bold ? "bg-primary/5 font-bold" : ""}>
      {cells.map((c, i) => (
        <TableCell key={i} className={i === cells.length - 1 ? "text-right" : ""}>
          {c}
        </TableCell>
      ))}
    </TableRow>
  );
}
