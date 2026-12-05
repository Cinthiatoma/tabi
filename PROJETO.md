# Tabi — projeto

**Status:** ativo, uso pessoal. Planejamento da viagem ao Japão (jan/fev 2027).

App web de planejamento de viagens (roteiros), PWA em HTML/JS puro. Organiza roteiro dia a dia, reservas, despesas, check-ins e listas. Dados e anexos no Supabase.

## Estrutura

- `index.html` — o app inteiro.
- `manifest.webmanifest`, ícones e `version.json` — instalação e versão.
- `supabase/functions/analise` — análise do roteiro com IA; registra execuções em `ai_runs` para limitar a frequência.

## Banco (Supabase, projeto "Tabi", us-west-2, plano grátis)

- `trips`: id (text), name, data (jsonb), version (bigint), updated_at.
- `ai_runs`: id, created_at.

## Rodar localmente

```bash
python3 -m http.server 8000
```
Abra `http://localhost:8000`.

## Pendências

1. Melhorar UX/UI com visual moderno usando IA (avaliados: Google Stitch e Lovable).
2. Decidir entre Supabase Pro e hospedagem mais barata para os três apps.
3. Alimentar o roteiro completo do Japão e testar a análise por IA.

## Observações

- Repositório público: github.com/Cinthiatoma/tabi.
- Segredos ficam nas variáveis do Supabase e não estão aqui.
