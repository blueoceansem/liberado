import { createContext, useContext, useState, type ReactNode } from "react";
import { z } from "zod";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, ShieldAlert } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

const FINALIDADES = [
  "Recrutamento e seleção",
  "Verificação de terceiros e prestadores",
  "Verificação de fornecedores e empresas",
  "Validação de documentos e identidade",
  "Outras finalidades empresariais",
  "Consultas para uso pessoal",
] as const;
const PESSOAL = "Consultas para uso pessoal";
const VOLUMES = [
  "Até 10 consultas",
  "De 11 a 50 consultas",
  "De 51 a 100 consultas",
  "De 101 a 300 consultas",
  "De 301 a 1.000 consultas",
  "Mais de 1.000 consultas",
  "Ainda não sei estimar",
] as const;

const contactSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome completo").max(120),
  empresa: z.string().trim().min(1, "Informe o nome da empresa").max(160),
  cargo: z.string().trim().min(1, "Informe seu cargo").max(120),
  email: z.string().trim().email("Informe um e-mail válido").max(200),
  whatsapp: z
    .string()
    .trim()
    .regex(/^[\d\s()+-]{8,30}$/, "Informe um WhatsApp válido"),
});

type Ctx = { open: () => void };
const DemoCtx = createContext<Ctx>({ open: () => {} });
export const useDemo = () => useContext(DemoCtx);

export function DemoProvider({ children, variant }: { children: ReactNode; variant: string }) {
  const [isOpen, setOpen] = useState(false);
  return (
    <DemoCtx.Provider value={{ open: () => setOpen(true) }}>
      {children}
      <Dialog open={isOpen} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92vh] overflow-y-auto rounded-3xl border-0 p-0 sm:max-w-xl">
          <DemoFormBody variant={variant} />
        </DialogContent>
      </Dialog>
    </DemoCtx.Provider>
  );
}

function Option({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "w-full rounded-xl border px-4 py-3 text-left text-sm transition-all",
        selected
          ? "border-brand bg-brand/10 font-medium text-navy shadow-sm"
          : "border-border bg-card text-foreground hover:border-brand/60",
      )}
    >
      {label}
    </button>
  );
}

function DemoFormBody({ variant }: { variant: string }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [finalidade, setFinalidade] = useState("");
  const [volume, setVolume] = useState("");
  const [form, setForm] = useState({ nome: "", empresa: "", cargo: "", email: "", whatsapp: "" });
  const [aceite, setAceite] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const pessoal = finalidade === PESSOAL;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = contactSchema.safeParse(form);
    const errs: Record<string, string> = {};
    if (!parsed.success) for (const i of parsed.error.issues) errs[String(i.path[0])] = i.message;
    if (!aceite) errs["aceite"] = "É necessário aceitar a Política de Privacidade";
    setErrors(errs);
    if (!parsed.success || !aceite) return;
    setSending(true);
    const { error } = await supabase.from("demo_requests").insert({ ...parsed.data, finalidade, volume, variante: variant });
    setSending(false);
    if (error) {
      setErrors({ geral: "Não foi possível enviar agora. Tente novamente em instantes." });
      return;
    }
    setStep(3);
  }

  const field = (k: keyof typeof form, label: string, type = "text") => (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-navy">{label}</span>
      <input
        type={type}
        value={form[k]}
        onChange={(e) => setForm({ ...form, [k]: e.target.value })}
        className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm outline-hidden transition focus:border-brand focus:ring-3 focus:ring-brand/20"
      />
      {errors[k] && <span className="mt-1 block text-xs text-destructive">{errors[k]}</span>}
    </label>
  );

  return (
    <div>
      <div className="bg-navy px-7 pb-6 pt-7 text-primary-foreground">
        <div className="mb-4 flex gap-2">
          {[1, 2].map((n) => (
            <span key={n} className={cn("h-1.5 flex-1 rounded-full", step >= n ? "bg-brand" : "bg-primary-foreground/20")} />
          ))}
        </div>
        <DialogHeader className="text-left">
          <DialogTitle className="text-2xl font-bold text-primary-foreground">Solicite uma demonstração</DialogTitle>
          <DialogDescription className="text-primary-foreground/70">
            {step === 1 ? "Conte um pouco sobre a necessidade da sua empresa." : "Preencha seus dados para conhecer o sistema."}
          </DialogDescription>
        </DialogHeader>
      </div>

      {step === 1 && (
        <div className="space-y-6 px-7 py-6">
          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-navy">Qual é a principal finalidade das consultas?</legend>
            <div className="grid gap-2">
              {FINALIDADES.map((f) => (
                <Option key={f} label={f} selected={finalidade === f} onClick={() => setFinalidade(f)} />
              ))}
            </div>
            {pessoal && (
              <p className="mt-3 flex items-start gap-2 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
                <ShieldAlert className="mt-0.5 size-4 shrink-0" />
                Esta demonstração é destinada exclusivamente a empresas que realizam verificações profissionais.
              </p>
            )}
          </fieldset>
          {!pessoal && (
            <fieldset>
              <legend className="mb-3 text-sm font-semibold text-navy">Quantas consultas sua empresa precisa realizar por mês?</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {VOLUMES.map((v) => (
                  <Option key={v} label={v} selected={volume === v} onClick={() => setVolume(v)} />
                ))}
              </div>
            </fieldset>
          )}
          <button
            type="button"
            disabled={!finalidade || !volume || pessoal}
            onClick={() => setStep(2)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cta px-6 py-3.5 text-sm font-semibold text-cta-foreground transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Continuar <ArrowRight className="size-4" />
          </button>
        </div>
      )}

      {step === 2 && (
        <form onSubmit={submit} noValidate className="space-y-4 px-7 py-6">
          {field("nome", "Nome completo")}
          <div className="grid gap-4 sm:grid-cols-2">
            {field("empresa", "Nome da empresa")}
            {field("cargo", "Cargo")}
          </div>
          {field("email", "E-mail corporativo", "email")}
          {field("whatsapp", "WhatsApp", "tel")}
          <label className="flex items-start gap-3 text-sm text-muted-foreground">
            <input type="checkbox" checked={aceite} onChange={(e) => setAceite(e.target.checked)} className="mt-1 size-4 accent-[var(--brand)]" />
            <span>Li e concordo com a Política de Privacidade.</span>
          </label>
          {errors["aceite"] && <span className="block text-xs text-destructive">{errors["aceite"]}</span>}
          {errors["geral"] && <p className="text-sm text-destructive">{errors["geral"]}</p>}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setStep(1)} className="inline-flex items-center justify-center rounded-full border border-border px-5 text-sm text-navy" aria-label="Voltar">
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-cta px-6 py-3.5 text-sm font-semibold text-cta-foreground transition hover:brightness-95 disabled:opacity-60"
            >
              {sending && <Loader2 className="size-4 animate-spin" />}Solicitar demonstração
            </button>
          </div>
        </form>
      )}

      {step === 3 && (
        <div className="px-7 py-12 text-center">
          <CheckCircle2 className="mx-auto size-14 animate-icon text-brand" />
          <p className="mt-4 text-xl font-bold text-navy">Solicitação recebida!</p>
          <p className="mt-2 text-sm text-muted-foreground">Nosso time comercial vai entrar em contato para agendar a demonstração.</p>
        </div>
      )}
    </div>
  );
}
