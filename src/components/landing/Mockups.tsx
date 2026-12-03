import { CheckCircle2, AlertTriangle, FileText, Search, Upload, Sparkles, FileSpreadsheet, ShieldCheck, Scale, IdCard, Building2, Car } from "lucide-react";

function Window({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_60px_-20px_color-mix(in_oklab,var(--navy)_45%,transparent)]">
      <div className="flex items-center gap-2 border-b border-border bg-secondary px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-destructive/60" />
        <span className="size-2.5 rounded-full bg-cta" />
        <span className="size-2.5 rounded-full bg-brand" />
        <span className="ml-3 truncate text-[11px] text-muted-foreground">{title}</span>
      </div>
      <div className="p-4 text-navy sm:p-5">{children}</div>
    </div>
  );
}

const Row = ({ icon: I, label, status, warn }: { icon: typeof FileText; label: string; status: string; warn?: boolean }) => (
  <div className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-border px-3 py-2.5">
    <span className="flex min-w-0 items-center gap-2.5 text-xs font-medium">
      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-brand/15 text-brand"><I className="size-3.5" /></span>
      <span className="truncate">{label}</span>
    </span>
    <span className={`flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${warn ? "bg-cta/30 text-navy" : "bg-brand/15 text-navy"}`}>
      {warn ? <AlertTriangle className="size-3" /> : <CheckCircle2 className="size-3 text-brand" />}{status}
    </span>
  </div>
);

export function HeroMockup() {
  return (
    <Window title="app.liberadoapp.com/consultas/resultado">
      <div className="flex items-center gap-3">
        <div className="relative grid size-12 place-items-center overflow-hidden rounded-xl bg-navy text-primary-foreground">
          <Search className="size-5" />
          <span className="animate-scan absolute inset-x-1 h-0.5 bg-brand" />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] text-muted-foreground">Resultado da consulta · CPF ***.482.***-09</p>
          <p className="truncate text-sm font-semibold">Mariana S. Oliveira</p>
        </div>
        <span className="ml-auto shrink-0 whitespace-nowrap rounded-full bg-brand/15 px-2.5 py-1 text-[10px] font-semibold">Concluída em 18s</span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        {[["7", "Categorias"], ["5", "Certidões"], ["1", "Atenção"]].map(([n, l]) => (
          <div key={l} className="rounded-xl bg-secondary py-2.5">
            <p className="text-lg font-bold">{n}</p>
            <p className="text-[10px] text-muted-foreground">{l}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-2">
        <Row icon={Scale} label="Antecedentes criminais" status="Nada consta" />
        <Row icon={IdCard} label="Dados cadastrais" status="Validado" />
        <Row icon={FileText} label="Certidão estadual" status="Emitida" />
        <Row icon={Building2} label="Processos judiciais" status="Revisar" warn />
      </div>
      <div className="mt-4 rounded-xl bg-navy p-3 text-primary-foreground">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold text-brand"><Sparkles className="size-3.5" /> Resumo</p>
        <p className="mt-1 text-[11px] leading-relaxed text-primary-foreground/80">Dados cadastrais conferem. 1 processo cível encontrado para revisão.</p>
      </div>
    </Window>
  );
}

export function PersonMockup() {
  return (
    <Window title="Consulta pessoa física">
      <p className="text-xs text-muted-foreground">Categorias consultadas</p>
      <div className="mt-3 grid grid-cols-1 gap-2">
        <Row icon={Scale} label="Antecedentes criminais (federal)" status="Nada consta" />
        <Row icon={Scale} label="Antecedentes criminais (estadual)" status="Nada consta" />
        <Row icon={ShieldCheck} label="Mandados de prisão" status="Nada consta" />
        <Row icon={IdCard} label="Situação do CPF" status="Regular" />
        <Row icon={Car} label="CNH" status="Válida" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {["certidao-federal.pdf", "certidao-estadual.pdf", "cpf-receita.pdf"].map((d) => (
          <span key={d} className="flex items-center gap-1.5 rounded-lg bg-secondary px-2.5 py-1.5 text-[10px] font-medium"><FileText className="size-3 text-brand" />{d}</span>
        ))}
      </div>
    </Window>
  );
}

export function BulkMockup() {
  const rows = [["Lote_admissoes_maio.xlsx", 100], ["Terceiros_facilities.csv", 72], ["Fornecedores_CNPJ.xlsx", 38]] as const;
  return (
    <Window title="Consultas em massa">
      <div className="grid place-items-center rounded-2xl border-2 border-dashed border-brand/50 bg-brand/5 py-6 text-center">
        <Upload className="size-7 animate-float text-brand" />
        <p className="mt-2 text-xs font-semibold">Importar planilha de CPF ou CNPJ</p>
        <p className="text-[10px] text-muted-foreground">.xlsx ou .csv</p>
      </div>
      <div className="mt-4 space-y-3">
        {rows.map(([n, p]) => (
          <div key={n}>
            <div className="flex justify-between text-[11px]"><span className="flex items-center gap-1.5 font-medium"><FileSpreadsheet className="size-3.5 text-brand" />{n}</span><span className="text-muted-foreground">{p}%</span></div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-secondary"><div className="animate-fill h-full rounded-full bg-brand" style={{ width: `${p}%` }} /></div>
          </div>
        ))}
      </div>
    </Window>
  );
}

export function ProfileMockup() {
  const items = [["Antecedentes criminais", true, "R$ —"], ["Mandados de prisão", true, "R$ —"], ["Dados cadastrais", true, "R$ —"], ["Processos judiciais", false, "R$ —"], ["Score de crédito", false, "R$ —"]] as const;
  return (
    <Window title="Perfis de consulta · Admissão operacional">
      <div className="space-y-2">
        {items.map(([l, on]) => (
          <div key={l} className="flex items-center justify-between rounded-xl border border-border px-3 py-2.5 text-xs">
            <span className="font-medium">{l}</span>
            <span className={`relative h-5 w-9 rounded-full transition ${on ? "bg-brand" : "bg-muted"}`}>
              <span className={`absolute top-0.5 size-4 rounded-full bg-card shadow transition-all ${on ? "left-4.5" : "left-0.5"}`} />
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between rounded-xl bg-navy px-4 py-3 text-primary-foreground">
        <span className="text-[11px] text-primary-foreground/70">Custo por consulta</span>
        <span className="text-sm font-bold">3 serviços selecionados</span>
      </div>
    </Window>
  );
}

export function AiMockup() {
  return (
    <Window title="Agente de IA · Análise da verificação">
      <div className="flex gap-3">
        <span className="grid size-9 shrink-0 animate-icon place-items-center rounded-xl bg-navy text-brand"><Sparkles className="size-4" /></span>
        <div className="rounded-2xl rounded-tl-sm bg-secondary p-3 text-[11px] leading-relaxed">
          Resumo da verificação de <b>João P. Almeida</b>: dados cadastrais conferem e não constam antecedentes criminais. Conforme os critérios da empresa, há <b>1 ponto de atenção</b>.
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <Row icon={CheckCircle2} label="Antecedentes criminais" status="Sem ocorrências" />
        <Row icon={AlertTriangle} label="Processo trabalhista ativo" status="Atenção" warn />
        <Row icon={CheckCircle2} label="Documento de identidade" status="Validado" />
      </div>
    </Window>
  );
}
