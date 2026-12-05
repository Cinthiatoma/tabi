# Tabi: contexto para a IA

> Regras de trabalho para IA (git pull antes, commit e push depois, deploy, design): veja **AGENTS.md**.

App web de planejamento de viagens (roteiros) da Cinthia, em HTML/JS puro e instalável como PWA.
Foi usado para planejar a viagem ao Japão de jan/fev 2027.

- `index.html`: o app inteiro.
- `manifest.webmanifest`, ícones e `version.json`: instalação como app e controle de versão.
- `supabase/functions/analise`: edge function que faz a análise do roteiro com IA (registra as execuções na tabela `ai_runs` para limitar a frequência).

## Banco (Supabase, projeto "Tabi", região us-west-2, plano grátis)
- `trips`: id (text), name, data (jsonb com o roteiro inteiro), version (bigint, controle de edição), updated_at.
- `ai_runs`: id, created_at (registro das análises do especialista).

## Hospedagem
- Código no GitHub: github.com/Cinthiatoma/tabi (público).
- Segredos ficam nas variáveis de ambiente do Supabase e **não** estão neste pacote.
