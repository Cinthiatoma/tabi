// Tabi · análise do especialista (chama a API da Anthropic com a chave guardada nos Secrets do Supabase)
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, "Content-Type": "application/json" } });
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  const key = Deno.env.get("ANTHROPIC_API_KEY");
  if (!key) return json({ error: "no_key" }, 503);
  const raw = await req.text();
  if (raw.length > 400_000) return json({ error: "too_large" }, 413);
  let body: { snapshot?: unknown; handled?: string[] };
  try { body = JSON.parse(raw); } catch { return json({ error: "bad_json" }, 400); }
  const handled = Array.isArray(body.handled) ? body.handled.map(String).slice(0, 60) : [];
  // limite: no máximo 1 análise a cada 2 minutos (protege a chave)
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: last } = await db.from("ai_runs").select("created_at").order("created_at", { ascending: false }).limit(1);
  if (last && last[0] && Date.now() - new Date(last[0].created_at).getTime() < 120_000) return json({ error: "rate_limited" }, 429);
  await db.from("ai_runs").insert({});
  const prompt = `Você é um especialista em viagens ao Japão (inverno, família com criança, Tóquio, Hakone, Kyoto, Osaka e esqui em Hokkaido/Tomamu). Analise os dados abaixo do app de planejamento da família.

PREMISSA: as datas e as cidades de cada dia estão corretas. Todo o resto precisa ser validado: hotéis (datas, noites cobertas, quartos, pagamentos), voos e trens (aeroportos, horários, conexões, tempo até o próximo compromisso), deslocamentos entre cidades e até aeroportos, bagagem, horários e dias de funcionamento das atrações, reservas e ingressos que precisam ser comprados com antecedência, documentos (passaporte, regras de entrada no Japão, Visit Japan Web), saúde e remédios (regras japonesas para medicamentos controlados), seguro (inclusive para esqui), dinheiro, internet, clima, gastos duplicados ou faltando, pendências atrasadas ou sem data.

Objetivo: evitar sustos. Foque principalmente no que ESTÁ FALTANDO ou pode dar errado. Não elogie e não repita o que já está resolvido. IMPORTANTE: antes de incluir cada item, confira a lista "pendencias" dos dados — se já existe uma pendência (aberta ou concluída) que trata do mesmo assunto, NÃO inclua o item. Hoje é ${new Date(Date.now() - 3 * 3600_000).toISOString().slice(0, 10)}. Seja concreto (cite datas, nomes e horários dos dados). Se algo depende de informação que você não tem certeza, diga "confirmar".
${handled.length?`\nAlertas que a família já tratou (ignorou ou virou pendência) — NÃO repita: ${handled.join(" | ")}\n`:""}
Responda SOMENTE com um array JSON (máximo 18 itens, do mais grave para o menos grave), em português do Brasil, neste formato:
[{"nivel":"critico|atencao|sugestao","area":"Hospedagem|Transporte|Roteiro|Documentos|Saúde|Dinheiro|Ingressos|Bagagem|Gastos|Pendências|Outros","titulo":"até 90 caracteres","detalhe":"até 260 caracteres, com a ação recomendada","prazo":"dd/mm ou vazio","pendencia_existente":"se mesmo assim o item tiver relação direta com uma pendência existente, o título exato dela; senão vazio"}]

DADOS (JSON):
${JSON.stringify(body.snapshot ?? {})}`;
  const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: Deno.env.get("ANTHROPIC_MODEL") || "claude-sonnet-5-5", max_tokens: 6000, messages: [{ role: "user", content: prompt }] }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) return json({ error: "api", status: r.status, detail: (j as any)?.error?.message || "" }, 502);
  const text = ((j as any).content || []).map((c: any) => c.text || "").join("");
  const m = text.match(/\[[\s\S]*\]/);
  let items: unknown = [];
  try { items = JSON.parse(m ? m[0] : text); } catch { return json({ error: "parse", text: text.slice(0, 500) }, 502); }
  return json({ items });
});
