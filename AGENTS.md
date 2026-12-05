# AGENTS.md

## Sincronização entre ferramentas (OpenCode ↔ Claude)

O repositório GitHub (`git@github.com:Cinthiatoma/tabi.git`) é o ponto de encontro
entre as ferramentas de IA. Regras:

1. **Antes de começar:** `git pull --rebase` para ver as mudanças feitas pela outra ferramenta.
2. **Ao terminar:** commitar com mensagem clara. Um hook local `post-commit` faz o
   `git push` automaticamente neste Mac; se o push falhar (ex.: mudança remota nova),
   rodar `git pull --rebase` e `git push origin HEAD` manualmente.
3. **Nunca** commitar segredos (tokens, chaves, `.env`).
4. O banco e as edge functions no Supabase são compartilhados em tempo real entre as
   ferramentas; não é preciso sincronizar por Git.
