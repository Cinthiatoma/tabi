# Changelog

Registro curto do que mudou, para o Claude e o OpenCode saberem o que o outro fez.
Entrada nova no topo: `- AAAA-MM-DD · Quem (Claude/OpenCode) · o que mudou`.
Detalhes completos: `git log`.

## 2026-12
- 2026-12-30 · Claude · Boas-vindas igual ao modelo com login só visual: logo tabi, caderno sem fundo, campos E-mail/Senha (sem função), "Esqueci minha senha" e "Criar conta da família" apenas ilustrativos, padrão de ondas ao fundo. O botão Entrar abre o app como antes.
- 2026-12-30 · Claude · Logo "tabi" em minúsculas com o pingo vermelho no i (como no modelo) no cabeçalho e nas boas-vindas.
- 2026-12-30 · Claude · Cabeçalho: logo igual ao da primeira página (palavra "Tabi" com o pingo vermelho no i), no lugar da montanha com o sol; nas outras abas aparece "Tabi · Título".
- 2026-12-30 · Claude · Listas: campo "Buscar na lista" em Pendências, Compras e Mala (filtra enquanto digita; limpa ao trocar de aba). Roteiro 21–25/01 atualizado direto no banco (Smart Stay Inn, Shinsekai, Solaniwa em 22/01).
- 2026-12-16 · Claude · Início igual ao modelo: cartão único (contagem, progresso e atalhos), Urgências & Alertas (4 mais atrasadas), Resumo da rota por hospedagem com aviso de check-in online e botões Ver roteiro/Análise IA/Cópia offline, Resumo financeiro. Saíram do Início a contagem com carinhas e o cartão Check-in e ingressos (Carteira segue nos atalhos).
- 2026-12-16 · Claude · Boas-vindas com a nova ilustração do caderno (sem login) e Início redesenhado: progresso das pendências com atalhos (Roteiro, Reservas, Despesas, Listas, Carteira, Cópia offline), urgências em cartão rosado e resumo financeiro. Fundo creme (#F9F6F0).
- 2026-12-16 · OpenCode · Despesas › Detalhes: cada linha simples mostra o status (pago, a pagar ou estimado) ao lado do nome, sem mudar o formato da lista.
- 2026-12-11 · OpenCode · Pendências: campo "Bloqueio" (uma pendência que precisa ser feita antes), mostrado na lista com 🔒 e aviso ao tentar concluir uma pendência bloqueada.
- 2026-12-10 · OpenCode · Pendências: botões "Transformar em" em uma linha só (Despesa · Reserva · Roteiro) e marcador "!" em cada pendência aberta.
- 2026-12-10 · Claude · Despesas: estimativas passam a ter data prevista (editável); 28 preenchidas pela data da descrição. Roteiro: dia 20/01 atualizado (Asakusa, Museu Nacional, Ameyoko, London Sports, Kandahar Outlet, Victoria Ochanomizu).
- 2026-12-10 · OpenCode · Despesas: desmarcar uma despesa paga pede confirmação antes de voltar para pendente.
- 2026-12-10 · OpenCode · Cópia offline gera o PDF direto (A4, 14 páginas com os dados atuais) sem abrir a impressão; sem internet, cai na impressão.
- 2026-12-10 · OpenCode · Carteira: "Adicionar" respeita o filtro (em Embarque abre o Check-in) e a página do item lista uma linha por pessoa (padrão do check-in), com anexo por pessoa; saiu o seletor "De quem? (toda a família)".
- 2026-12-10 · OpenCode · Roteiro: sem chips de ingressos da Carteira e sem o cartão de anexos do dia (ingressos ficam na Carteira). Reservas: saiu a aba "Por tipo / Linha do tempo".
- 2026-12-10 · OpenCode · Início: "Check-in e ingressos" no mesmo formato de atalho da cópia offline, adequado à largura da tela.
- 2026-12-10 · OpenCode · Início: nova ordem (contagem → resumo da rota → pendências urgentes → check-in e ingressos → cópia offline), sem a caixa de pendências e sem a descrição das urgentes.
- 2026-12-10 · OpenCode · Despesas › Detalhes: categoria expandida usa o mesmo formato simples de lista das pessoas (nome + valor).
- 2026-12-10 · OpenCode · Despesas: nome da despesa limitado a 2 linhas com reticências, descrição em 1 linha e sem o nome da pessoa.
- 2026-12-10 · OpenCode · Despesas › Detalhes: "Por pessoa" e "Por categoria" começam fechados e cada categoria abre mostrando as despesas dela.
- 2026-12-10 · OpenCode · Despesas: cores da barra (pago verde mais claro, a pagar amarelo, estimado cinza) e "A pagar" vira um cartão único com a lista dentro.
- 2026-12-10 · OpenCode · Despesas: faixa "A pagar" um pouco maior e com mais espaço antes dos filtros.
- 2026-12-10 · OpenCode · Despesas: os detalhes (gráfico, por pessoa, por categoria) agora abrem como tela própria ao tocar em "Gastos da viagem", em vez de aba.
- 2026-12-10 · OpenCode · Despesas › Detalhes: "De quem são as despesas" vira "Por pessoa" (só quem tem gasto) e o quadro por categoria usa uma escala comum entre categorias, mostra só o que importa (a pagar/orçamento) e estimativas em dourado. Dados: datas de compra das despesas estimadas limpas.
- 2026-12-10 · OpenCode · Despesa: ao marcar "Valor estimado", a data da compra é limpa e não é salva.
- 2026-12-10 · OpenCode · Despesas: o card "Gastos da viagem" agora abre os Detalhes (mesmo gráfico pago/a pagar/estimado, despesas por pessoa e por categoria). O card "De quem são as despesas" saiu do Resumo.
- 2026-12-10 · OpenCode · Reservas: o botão "+ Lançar gasto" dos transportes aparece só nos que ainda não foram comprados (os já comprados têm o gasto em Despesas).
- 2026-12-10 · OpenCode · Roteiro: botão de editar o dia com fundo azul-marinho e ícone branco (mais visível).
- 2026-12-10 · OpenCode · Lista de compras: remove a dica "Toque no quadrado…".
- 2026-12-10 · OpenCode · Validar viagem: botão da análise do especialista movido para o topo, logo após o resumo.
- 2026-12-10 · OpenCode · Mala: tocar na seta (ou no texto) abre o item; só o quadrado marca como embalado. Início: sai o atalho de Reservas, Carteira vira "Check-in e ingressos" sem o próximo embarque. Compras: valor do item normal, totais em negrito e um pouco maiores.
- 2026-12-10 · OpenCode · Validar viagem: "Validar viagem" virou botão de verdade, "Refazer análise" logo após o cabeçalho e a cópia offline saiu para o Início, gerando PDF pela impressão.
- 2026-12-10 · OpenCode · Despesas: a lista "A pagar" já abre expandida.
- 2026-12-10 · OpenCode · Despesas reformulada: topo enxuto (um total, uma barra, valores na legenda), faixa de pagamentos recolhível, lista única agrupada por mês e nova aba Categorias (com Orçamento).
- 2026-12-10 · OpenCode · Mala: itens com seta à direita, seguindo o padrão visual das outras listas (indica que abre para editar).
- 2026-12-10 · OpenCode · Lista de compras: valor como coluna à direita (em vez de comentário embaixo), total por pessoa no cabeçalho de cada uma e remoção da linha explicativa de conversão/médias.
- 2026-12-10 · OpenCode · Reservas: cartões de hospedagem e transporte sem preço/pago, comprovante e anexos; só o botão "+ Lançar gasto" quando não há despesa vinculada.
- 2026-12-10 · OpenCode · Reservas: listas de Voos e de Outros separadas (em vez de "Voos e trens") e botão "+ Lançar gasto" em cada transporte, que cria a despesa vinculada.
- 2026-12-10 · OpenCode · Pendências: cada item pode virar despesa, reserva de hospedagem ou item do roteiro (na tela de edição). Mala: cada item pode virar despesa. Ao transformar, a pendência é marcada como concluída.
- 2026-12-10 · OpenCode · Menu inferior um pouco maior (62px para 69px) e Guia Gastronômico com fundo pêssego claro.
- 2026-12-10 · OpenCode · Reservas × Despesas: a hospedagem mostra só estadia e reserva; valor, prazo e "pago" vêm só da despesa vinculada. Tocar em "Reservado · a pagar" marca a despesa como paga; hospedagem sem despesa mostra "+ Lançar gasto"; a validação avisa hospedagem sem gasto lançado.
- 2026-12-10 · OpenCode · Listas › Compras: campo por item renomeado para "Valor médio" e total previsto fixo no cabeçalho da lista (com a conversão dos itens em iene).
- 2026-12-10 · OpenCode · Roteiro: Guia Gastronômico volta a ter o ícone verde e ganha fundo amarelo claro para destacar.
- 2026-12-10 · OpenCode · Roteiro: Guia Gastronômico com ícone em vermelho de destaque. Dados: item TeamLab Planets removido da Carteira.
- 2026-12-10 · OpenCode · Validação automática de horários: confere visitas do roteiro contra abertura/fechamento das lojas e atrações cadastradas (ex.: observatório fecha 17h30 e na 1ª/3ª terça).
- 2026-12-10 · OpenCode · Reservas: voos e trens ordenados por data e, no mesmo dia, por horário (sem horário por último).
- 2026-12-06 · OpenCode · Validação: pendência criada a partir do especialista agora tem um único título curto (até 90 caracteres), sem copiar a análise para a observação.
- 2026-12-05 · OpenCode · Menu inferior um pouco maior (54px para 62px, ícones de 20px).
- 2026-12-05 · OpenCode · Roteiro: alvos de toque maiores (mapa 34px, excluir 30×34, links 40px) e chips dos dias mais baixos (73px para 61px).
- 2026-12-05 · OpenCode · Roteiro: linha do tempo não estoura mais o cartão em telas estreitas (minmax(0,1fr)) e horários alinhados com números tabulares.
- 2026-12-05 · OpenCode · Roteiro: "Pagar até" não estoura mais o cartão de troca de hotel em telas estreitas (quebra linha).
- 2026-12-05 · OpenCode · Reavaliação do menu inferior: remove desfoque morto (fundo é opaco), mantém cores atuais, altura 54px e raio 12px.
- 2026-12-05 · OpenCode · Menu inferior menos arredondado (raio de 24px para 12px).
- 2026-12-05 · OpenCode · Menu inferior mais baixo (73px para 54px), mantendo a largura de 520px.
- 2026-12-05 · OpenCode · Menu inferior mais estreito (largura máxima de 520px para 400px).
- 2026-12-05 · OpenCode · Roteiro: remove a legenda "Dia com troca de hotel".
- 2026-12-05 · OpenCode · Roteiro: dias de troca de hotel com a mesma cor dos demais chips, mantendo só a faixa inferior vermelha (remove fundo rosado e bolinha).
- 2026-12-05 · Claude · Teste de sincronização Claude → OpenCode.
- 2026-12-05 · Claude · Amplia AGENTS.md (estrutura, deploy, design) e cria este CHANGELOG para sincronizar Claude e OpenCode via git.
- 2026-12-05 · OpenCode · Cria AGENTS.md e CLAUDE.md com a convenção de sincronização (hook post-commit faz push no Mac).
- 2026-12-05 · OpenCode · Adiciona skill frontend-design em `.opencode/skills/`.
- 2026-12-05 · OpenCode · Documenta o projeto (PROJETO.md, CONTEXTO_PARA_IA.md, README com link do app).
- 2026-12-05 · Claude · Menu com aba ativa escura e faixa inferior nos dias do roteiro.
- 2026-12-05 · Claude · Análise do especialista via função no Supabase.
- 2026-12-04 · Claude · Carteira (ingressos e embarques); despesas em ienes com cotação do dia; botão + em Despesas; app recarrega sozinho com versão nova; cartão de troca de hotel no roteiro.
- 2026-12-02 · Claude · Ajustes em Reservas e Roteiro; barra de status sólida no iPhone.

## 2026-11
- 2026-11-30 · Claude · Status de pagamento nas Reservas; Option+Enter nas observações; correção na edição das pendências.
- 2026-11-29 · Claude · Tabi com dados no Supabase (migração concluída); marca com o pingo laranja no i.
