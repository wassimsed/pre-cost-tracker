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
import { eurToDa, formatDA } from "@/lib/calculations";

const chartData = [
  { name: "MP", CRPR: eurToDa(660000), CPPR: eurToDa(672000) },
  { name: "MOD", CRPR: eurToDa(580000), CPPR: eurToDa(588000) },
  { name: "Fabrication", CRPR: eurToDa(160000), CPPR: eurToDa(168000) },
  { name: "Montage", CRPR: eurToDa(100000), CPPR: eurToDa(100800) },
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
              <Tr cells={["Matières premières", "4 kg", "6 000 DA/kg", "24 000 DA"]} />
              <Tr cells={["MOD", "1 h", "21 000 DA/h", "21 000 DA"]} />
              <Tr cells={["Centre Fabrication (1h-machine)", "1 h", "6 000 DA/h", "6 000 DA"]} />
              <Tr cells={["Centre Montage (0,4h-ouvrier)", "0,4 h", "9 000 DA/h", "3 600 DA"]} />
              <Tr bold cells={["TOTAL", "—", "—", "54 600 DA"]} />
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
              <Tr cells={["MP", "16 500 kg", "6 000 DA/kg", "99 000 000 DA"]} />
              <Tr cells={["MOD", "4 000 h", "21 750 DA/h", "87 000 000 DA"]} />
              <Tr cells={["Fabrication", "4 000 h-machines", "6 000 DA/u", "24 000 000 DA"]} />
              <Tr cells={["Montage", "2 000 h-ouvriers", "7 500 DA/u", "15 000 000 DA"]} />
              <Tr bold cells={["TOTAL", "—", "—", "225 000 000 DA"]} />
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
                ["MP", "99 000 000 DA", "100 800 000 DA", "108 000 000 DA", "−1 800 000 DA", "🟢 Favorable"],
                ["MOD", "87 000 000 DA", "88 200 000 DA", "94 500 000 DA", "−1 200 000 DA", "🟢 Favorable"],
                [
                  "Fabrication",
                  "24 000 000 DA",
                  "25 200 000 DA",
                  "27 000 000 DA",
                  "−1 200 000 DA",
                  "🟢 Favorable",
                ],
                ["Montage", "15 000 000 DA", "15 120 000 DA", "16 200 000 DA", "−120 000 DA", "🟢 Favorable"],
              ].map((c) => (
                <Tr key={c[0]} cells={c} />
              ))}
              <Tr
                bold
                cells={[
                  "TOTAL",
                  "225 000 000 DA",
                  "229 320 000 DA",
                  "245 700 000 DA",
                  "−4 320 000 DA",
                  "🟢 Favorable",
                ]}
              />
            </TableBody>
          </Table>
          <div className="mt-6 rounded-xl bg-success-bg border border-success/30 p-5 text-success">
            <p className="font-semibold text-base">
              Écart Global = 225 000 000 − 229 320 000 = −4 320 000 DA → FAVORABLE ✓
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
                  formatter={(v: number) => formatDA(v)}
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
