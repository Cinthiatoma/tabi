# Tabi: instruções para agentes de IA

Este arquivo é lido pelo **OpenCode** (AGENTS.md) e pelo **Claude** (via CLAUDE.md, que aponta para cá).
As duas ferramentas editam o mesmo repositório. **O GitHub (branch `main`) é a única fonte da verdade.**
Nenhuma das duas vê a outra diretamente: elas só se enxergam pelo que está commitado e enviado (push).

## Regra de ouro: sincronizar sempre

1. **Antes de editar qualquer coisa:** `git pull --rebase origin main`.
   Leia as últimas entradas do `CHANGELOG.md` e `git log --oneline -10` para saber o que a outra ferramenta mudou.
2. **Depois de cada mudança pronta:** commit + `git push origin main` na hora. Nada fica só no disco local.
3. **Registre no `CHANGELOG.md`** (entrada nova no topo, data + quem fez: Claude ou OpenCode + o que mudou).
   Decisões de design ou regras novas também vão para este AGENTS.md.
   No Mac da Cinthia (onde roda o OpenCode) um hook local `post-commit` já faz o `git push` sozinho.
   O Claude roda na nuvem e faz o push explicitamente.
4. Se o push for recusado, faça `git pull --rebase origin main`, resolva conflitos mantendo as duas mudanças, e envie de novo.
   Nunca use `git push --force` na `main`.
5. Nunca commitar segredos (tokens, chaves, `.env`). O repo é público.
6. O banco e as edge functions no Supabase são compartilhados em tempo real entre as ferramentas; não precisam de sincronização por git
   (mas o código das edge functions em `supabase/functions/` deve ficar igual ao que está publicado).
7. Mensagens de commit em português, curtas, no estilo "Área: o que mudou" (ex.: `Reservas: remove botão Ligar`).

## Estrutura

- `index.html`: o app inteiro (HTML + CSS + JS puro, ~300 KB). O CSS está em camadas de temas sobrepostas no início do arquivo; a última regra vence.
- `version.json` + constante `APP_VER` no `index.html`: controle de versão (ver Deploy).
- `manifest.webmanifest`, ícones: instalação como PWA.
- `supabase/functions/analise`: edge function da análise do roteiro com IA (registra em `ai_runs` para limitar a frequência).
- `.opencode/skills/`: skills do OpenCode (ex.: frontend-design).
- Navegação por hash: `#inicio`, `#roteiro`, `#hoteis` (Reservas), `#gastos` (Despesas), `#pendencias` (Listas).

## Banco (Supabase, projeto "Tabi", us-west-2, plano grátis)

- `trips`: id (text), name, data (jsonb com o roteiro inteiro), version (bigint, controle de edição), updated_at. Viagem atual: `japao-2027`.
- `ai_runs`: id, created_at.
- Segredos ficam nas variáveis de ambiente do Supabase. **Nunca** commitar chaves secretas (o repo é público).

## Deploy

- GitHub Pages publica a `main` direto: https://cinthiatoma.github.io/tabi/
- A cada mudança no app, **atualize o mesmo número** em `APP_VER` (index.html) e em `version.json` (`{"v":"..."}`).
  Use um número maior que o atual (ex.: timestamp Unix em segundos). O app aberto no celular recarrega sozinho quando a versão muda.
- Rodar localmente: `python3 -m http.server 8000` e abrir http://localhost:8000

## Decisões de design (respeitar)

- **Manter as cores atuais do app.** O redesign completo (fonte Zen Kaku Gothic New, fundo pedra, cartões sem borda) foi avaliado e **recusado** em 2026-12-05.
- Aplicado do redesign, e só isso: aba ativa do menu inferior em azul-marinho (escura) e faixa inferior nos dias do roteiro (vermelha no dia ativo e nos dias de troca de hotel).
- Interface em português do Brasil. Textos curtos.
- Mudanças pequenas e focadas; não reescrever o arquivo inteiro.

## Reservas × Despesas (regra de dados)

- Reservas (`hotels`) guarda só estadia e reserva: nome, cidade, datas, horários, nº da reserva, links, contatos, anexos.
- O dinheiro (valor, prazo, pago ou não, quem pagou, forma) mora **só na despesa vinculada** (`expenses`), apontada por `hotel.exp`.
- Não recriar campos de valor ou pagamento dentro da hospedagem. "Pago" da hospedagem é derivado: a despesa vinculada está paga.
- O nome da despesa vinculada acompanha o nome da hospedagem (sincronizado ao salvar a reserva).
- Voos e trens ainda guardam o próprio prazo (`pagto`), sem despesa vinculada.
