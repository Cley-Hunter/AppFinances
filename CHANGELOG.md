# Histórico de versões

## 1.12.0 (beta) — 2026-12-25

- **Rodapé estilo WeFinance:** menu de baixo no celular com 5 itens
  e o **+ Lançar** em destaque bem no centro (+ simples no círculo);
  cabeçalho e rodapé **fixos**, com o conteúdo rolando entre eles
  (botão central íntegro também no iPhone instalado/safe-area).
- **Lançar em sobreposição:** o formulário abre como folha/modal
  **por cima da tela atual** (rodapé, sidebar, atalhos e + rápido de
  conta/cartão); ao salvar, fecha e a tela de origem já volta com os
  valores atualizados. **Título de toda sobreposição na mesma linha
  do botão fechar**, em cabeçalho fixo da folha (mdShow), com o corpo
  rolando abaixo.
- **Parcelas no menu:** quantidade de parcelas em menu suspenso
  **2x–10x** + opção **“Outra quantidade…”** para digitar acima de
  10 (validação 2–420; prévia de faturas inalterada; edição de
  parcelado >10 abre no modo digitar).
- **Dividir com várias pessoas:** botão **＋ Adicionar pessoa** no
  Lançar/Editar (até 20), modos igualmente/percentual/valor fixo com
  soma das outras ≤ total e restante = minha parte; modelo
  `div.pessoas` compatível com o legado de 1 pessoa; **Acerto do
  mês por pessoa** (parte, saldo e confirmação individuais) e aviso
  no WhatsApp por pessoa.
- **Estorno por lançamento:** a guia Estorno saiu do Lançar (o tipo
  interno segue para voz/frase/importação); cada despesa ganha o
  botão **↩** que cria o estorno **na hora**, com a **data de hoje**,
  mesmo valor/conta, categoria Estorno (abate despesa/fatura, nunca
  receita), vínculo com o original (sem duplicar) e **Desfazer**.
- **Cofrinho CDI:** rendimento provisório não cai mais em
  **feriado** — nova lista de feriados (fixos + móveis pela Páscoa)
  no crédito provisório e migração que estorna provisórios de
  feriado já lançados, preservando itens oficiais e ajustes manuais
  pelo valor real do banco.

## 1.11.0 (beta) — 2026-12-19

- **Cofrinho no Início com rendimento %CDI por dia útil:** card próprio
  fora do saldo disponível, rendimento acumulado em destaque, detalhe
  com movimentações e rendimentos dia a dia, Guardar/Retirar.
- **Foto do cupom + QR da nota:** leitura do texto da foto no aparelho
  e busca na página oficial da nota quando o QR permite, sempre com
  confirmação editável antes de salvar.
- **Fatura com limite:** barra do limite usado e quanto ainda pode
  gastar; movimentações agrupadas por dia; olhinho para esconder
  valores.
- **Campos de valor formatados** na moeda escolhida enquanto digita,
  sem converter valores.
- **Visual:** paleta escura grafite, fonte do sistema com números
  tabulares; no computador, menus abertos na barra lateral
  auto-ocultável e grade densa de caixas.
- **Relatório executivo em 1 página** e fatura sempre completa no
  Extrato/PDF/CSV, com a soma batendo com o total.
  Português, inglês e espanhol.

## 1.10.0 (beta) — 2026-12-17

- **Grande pacote de melhorias** (aplicado em etapas silenciosas ao
  longo de 2026-12-17 e anunciado nesta versão): cartão com detalhe
  em abas por mês e lançamentos tocáveis, filtros "A pagar" (só a
  próxima fatura a fechar) e "Pagos" (fatura paga do mês de
  referência); botão único "Ler boleto/cupom/carnê" (um ou vários
  seguidos); sincronização automática ao abrir/voltar/online com selo
  de pendente, merge mais seguro e troca de conta Google sem misturar
  dados; backup/restauração validados; tour de boas-vindas mais curto
  e checklist enxuto; Extrato geral sem futuro escondido e cálculos
  revisados; PDF com prévia/compartilhar em qualquer aparelho e texto
  buscável; pagamento parcial de fatura; meta vinculada a cofrinho;
  tags e foto do comprovante no lançamento (foto só no aparelho);
  IndexedDB e índices — app mais rápido com muitos lançamentos.
  Português, inglês e espanhol.

## 1.9.2 (beta) — 2026-12-16

- **Chave Pix opcional nas despesas divididas:** em Ajustes, campo
  opcional “Minha chave Pix” (outras moedas: dados genéricos para
  receber pagamento), salvo junto dos dados do usuário e sincronizado
  como o resto. Ao avisar no WhatsApp (item dividido ou resumo do
  Acerto) quando a outra pessoa deve ao usuário, opção “Incluir minha
  chave Pix” liga/desliga por mensagem, lembrando a última escolha,
  com prévia da mensagem; se a chave estiver vazia, o app pede ali
  mesmo e salva para as próximas. A chave nunca entra quando o usuário
  é quem deve, nem na confirmação de pagamento, e nada é enviado
  automaticamente. Português, inglês e espanhol; Manual e apresentação
  atualizados.

- **Melhoria (sem nova versão, 2026-12-17): Metas e investimentos
  vivos.** Cada meta mostra quanto falta e, com prazo, quanto guardar
  por mês pra chegar lá; barrinha com marcos 25/50/75/100% e previsão
  de atingir no ritmo atual (ou quantos meses passa do prazo). Botão
  **+ Guardar** aporta na hora com atalhos 10/20/50/100 somando a cada
  toque e Desfazer. Campo "E se eu guardar a mais por mês?" mostra a
  nova data prevista ao vivo. Cofrinhos ganham taxa mensal opcional e
  simulação de 6/12 meses (rotulada como simulação, sem promessa de
  rendimento). Meta atingida ganha comemoração discreta e botão para
  criar a próxima. Português, inglês e espanhol; Manual atualizado.

- **Melhoria (sem nova versão, 2026-12-17): botões rápidos de valor
  somam.** Na tela Lançar, os atalhos ficam só até 100 (10/20/50/100,
  sem o 200) e cada toque soma ao valor já digitado em vez de
  substituir — tocar 50 depois 20 dá 70; 100 duas vezes dá 200.

- **Melhoria (sem nova versão, 2026-12-17): tela Cartões organizada
  em seções.** Primeiro **🏦 Contas** (com o total em conta) e depois
  **💳 Cartões de crédito** (com o total das faturas a pagar). No card
  de cada cartão, o destaque passa a ser a fatura — a fechada a pagar,
  quando houver, e a aberta — com o vencimento; a barrinha mostra o
  uso do limite e o limite disponível fica menor, embaixo. Contas
  zeradas ficam mais discretas e quem tem saldo ou fatura maior aparece
  primeiro. Toque no card continua abrindo movimentos/fatura.

- **Correção (sem nova versão, 2026-12-17): PDF do extrato no iPhone
  instalado.** O `print()` é ignorado no app da tela inicial; agora, no
  iOS, o relatório (geral, fatura, conta ou cartão) abre numa view
  própria com **Gerar e compartilhar PDF** — o arquivo é gerado no
  aparelho (html2canvas + jsPDF locais, MIT) e sai pela folha de
  compartilhar/baixar — sem botão Imprimir no app instalado (não fazia nada ali) e com a
  view do relatório legível no celular (resumo 2×2, valores inteiros;
  o PDF gerado mantém o layout A4). Desktop/Android seguem na
  impressão direta. Fatura continua completa, somas idênticas.

- **Correção (sem nova versão, 2026-12-17): tela inicial no celular.**
  O rótulo “Boleto/cupom” vazava do botão de ação rápida (agora quebra
  em duas linhas limpas) e os cards de insights eram uma fileira
  rolável sem indicação, com o card de vencimentos parecendo cortado
  (agora grade 2 colunas que cabe na tela; alerta de orçamento ímpar
  ocupa a largura toda, e o card de taxa de economia também).

- **Melhoria (sem nova versão, 2026-12-17): categoria do Dashboard
  clicável.** Tocar numa categoria de “Despesas por categoria” (lista
  ou fatia do gráfico) abre as despesas daquela categoria no mês
  exibido, mais recentes primeiro, com o mesmo critério do gráfico
  (filtros do Dashboard incluídos) para o total bater; tocar num item
  abre a edição dele e fechar volta ao Dashboard sem perder a rolagem.

- **Melhoria (sem nova versão, 2026-12-17): barras de Receitas x
  despesas clicáveis.** No Dashboard, tocar numa barra do gráfico de
  6 meses (verde = receitas, vermelha = despesas) abre os lançamentos
  daquele tipo naquele mês, mais recentes primeiro, com o mesmo
  critério do gráfico (filtros do Dashboard, ignorados fora, receitas
  sem estornos e despesas já descontando estornos — o estorno aparece
  positivo na lista) para o total bater com a barra; tocar num item
  abre a edição dele.

## 1.9.1 (beta) — melhoria sem nova versão (2026-12-16)

- **Editar/excluir direto do Acerto (melhoria sem nova versão):** cada
  item do Acerto ganhou ✎ para editar o lançamento (valor, data,
  divisão) e menu ⋯ com “Remover divisão” (o lançamento continua) e
  “Excluir lançamento” (com escopo somente esta/próximas/todas quando
  parcelado ou recorrente) — confirmação e Desfazer, em português,
  inglês e espanhol.

- **Mensagem de acerto mais legível (melhoria sem nova versão):** cada
  informação em sua linha, com respiro entre blocos, data completa
  (dd/mm/aaaa) e parcela no formato 01/12 quando o gasto dividido é
  parcelado — no aviso do item, no resumo do acerto e na confirmação
  de pagamento, em português, inglês e espanhol.

- **Atualizar sem excluir o atalho (melhoria sem nova versão):** o app
  instalado agora verifica atualização ao abrir e ao voltar para ele,
  avisa “Nova versão disponível” com botão “Atualizar agora” e tem
  “Verificar atualização” em Ajustes. Atualizar não apaga dados nem
  pede login de novo — não precisa excluir e readicionar o atalho.

- **Avisar no WhatsApp sem tela branca (melhoria sem nova versão):** no
  celular o aviso abre direto o app do WhatsApp (`whatsapp://send`),
  por cima do app instalado — sem aba em branco embutida e sem perder a
  tela onde a pessoa estava (Acerto/formulário). No computador abre o
  WhatsApp Web. Se o WhatsApp não abrir, o app oferece copiar a
  mensagem pronta em vez de deixar tela branca.

- **Linguagem direta na divisão:** sai o confuso “saldo do mês comigo”;
  a mensagem do WhatsApp e o Acerto agora dizem “valor pendente a
  pagar” / “pendente a receber” (e “valor pendente que eu te devo”
  quando é o usuário quem deve), em português, inglês e espanhol.
- **Confirmar pagamento:** no Acerto, botão “✅ Confirmar pagamento”
  por lançamento ou do total da pessoa. Ao confirmar, marca como pago
  e oferece na hora “💬 Avisar no WhatsApp” com a confirmação pronta
  (item, parte paga e quanto ainda ficou pendente), com Desfazer.

- **Dividir gasto mais fácil:** no lançamento, seletor “Só eu |
  👥 Dividir com alguém” no mesmo padrão de “À vista | Parcelado” —
  ao dividir, abrem nome, divisão (metade/percentual/valor) e quem
  pagou, com prévia ao vivo da parte da pessoa. Vale também na edição.
- **Avisar na hora:** ao salvar um gasto dividido (formulário ou voz),
  aparece “Lançamento salvo ✓” com botão “💬 Avisar no WhatsApp” e
  Desfazer — sem procurar o lançamento na lista.
- **Mensagem padronizada:** o WhatsApp recebe texto estruturado com
  quebras de linha e negrito (item, parte, saldo do mês e link
  completo), no resumo do acerto com a lista de itens, no idioma e
  na moeda do app.

## 1.9.0 (beta) — 2026-12-15

- **Dividir gasto + avisar no WhatsApp:** no lançamento de despesa,
  campo “👥 Dividir com” (nome com sugestões de quem já foi usado) e
  divisão metade/metade, percentual ou valor fixo da parte da outra
  pessoa, com “quem pagou”. Selo “👥 dividido com X” nas listas e no
  Extrato, com botão 💬 na linha.
- **Acerto do mês** (Mais › Acerto e card no Início quando há divisões
  no mês): por pessoa, total dividido, parte dela, já acertado e saldo
  “X te deve / você deve para X”, com “Marcar como acertado” por
  lançamento ou do saldo, sempre com Desfazer.
- **Avisar no WhatsApp:** abre `wa.me/?text=` com a mensagem pronta
  (gasto, parte, data e saldo do mês) no idioma e na moeda do app —
  o usuário escolhe o contato, confere e envia. Sem número do app,
  sem servidor, nada enviado automaticamente.
- **Voz/texto:** “dividi o mercado de 300 com a Taty”, “mercado 300
  dividido com a Taty”, “split the groceries 300 with Ana” preenchem
  a divisão no cartão “Entendi ✓”.
- Manual e página de apresentação ganharam a explicação do recurso;
  textos novos em português, inglês e espanhol. Dados antigos sem o
  campo de divisão não quebram.

## 1.8.2 (beta) — 2026-12-15

- **Correção (sem nova versão):** painel do sininho no app instalado
  na tela inicial ganhou botão ✕ sempre visível, rolagem interna,
  fechamento tocando fora/Escape e respeito à área segura do aparelho
  (cabeçalho, modais, submenu e toast idem) — sem prender a tela.
- **Lançamento por voz/texto livre em português, inglês e espanhol:**
  o microfone (`SpeechRecognition`) escuta no idioma escolhido
  (Ajustes › Idioma) e o interpretador local entende os três idiomas —
  ex.: “spent 45 at the market yesterday”, “gasté 45 en el mercado
  ayer”. Valores por extenso (one hundred, mil quinientos, cuarenta y
  cinco), datas relativas e dias da semana (yesterday/ayer,
  tomorrow/mañana, “on the 5th”, “el día 5”), parcelas (“em 3x”, “in 3
  installments”, “3 payments”, “en 3 cuotas”), moedas (dollars/euros/
  pounds/pesos + cents, dólares/euros/pesos + centavos), verbos de
  receita/despesa e palavras de cartão/conta nos três idiomas.
- **Categoria sugerida multilíngue:** palavras-chave em inglês e
  espanhol (groceries/supermarket, restaurant/coffee, pharmacy,
  gas station, rent, subscription; supermercado, restaurante,
  farmacia, alquiler, suscripción etc.) apontam para as categorias
  internas existentes, sem renomear dados salvos.
- Fecha a última pendência da internacionalização da v1.8.0.
- **Interpretação fluida, do jeito que a pessoa fala:** ordem livre
  (“mercado ontem 45 reais”), valores por extenso e gírias (“cinquenta
  conto”, “45 e 90”), datas naturais (semana passada, dia 20 de
  dezembro, daqui a 3 dias, sexta que vem), pago × pendente pelo verbo
  (“paguei” × “tenho que pagar/vence”), parcelas com total ou valor da
  parcela (“3 parcelas de 300” = 900), transferência entre contas
  (“transferi 500 do Itaú pro Mercado Pago”), recorrência mensal
  (“todo dia 5 pago 199 da academia”), conta/cartão por nome ou apelido
  (credcard, picpay black, ml card) e até vários itens na mesma frase
  (“gastei 32 no lanche e 4 no café”). Tudo local, sem API externa.
- **Cartão de confirmação “Entendi ✓”:** mostra o que foi interpretado
  (tipo, descrição, valor, data, categoria, conta, pago/pendente,
  parcelas/recorrência) com Salvar (com Desfazer), Ajustar (formulário
  preenchido) e Falar de novo. Se faltar o valor ou a descrição,
  pergunta só aquilo. Microfone com transcrição ao vivo, tolerando
  pausas, e exemplos curtos na tela nos três idiomas.

## 1.8.1 (beta) — 2026-12-15

- **Privacidade e termos em três idiomas:** as páginas de política de
  privacidade e termos de uso ganharam seletor Português/English/Español,
  seguindo o idioma salvo do app (`fin_lang`) ou o do navegador. Texto
  jurídico traduzido fielmente, sem mudar o conteúdo (LGPD, permissão
  `drive.appdata` e contato por DM mantidos).
- **Moeda por região:** os valores usam a moeda detectada pela região do
  aparelho (`navigator.language`: pt-BR→BRL, en-US→USD, Europa→EUR,
  en-GB→GBP, es-MX→MXN, es-AR→ARS, es-CO→COP, es-CL→CLP, es-PE→PEN;
  fallback BRL), em telas, PDFs e CSV. Seletor manual em Ajustes ›
  Moeda (preferência salva no aparelho); trocar a moeda só muda símbolo
  e formato — valores já lançados não são convertidos.
- **Traduções faltantes corrigidas:** menu “Mais” (Fixas, Metas,
  Importar, Manual, Ajustes), botão “Sincronizar” do cabeçalho e
  saudação do Início agora traduzem em inglês e espanhol (o tradutor
  passou a lidar com prefixo de emoji/símbolo e saudações dinâmicas).

## 1.8.0 (beta) — 2026-12-15

- **App em três idiomas:** português, inglês e espanhol em toda a
  interface (navegação, telas, modais, sininho, Manual, PDFs e CSV),
  com seletor em Ajustes › Idioma e também na tela de login. Na primeira
  abertura, o idioma segue o do navegador; a preferência fica salva no
  aparelho e a troca é instantânea, sem perder o estado.
- **Formatação por idioma:** datas e números seguem o idioma escolhido
  (ex.: 12/15/2026 e R$1,234.50 em inglês); a moeda continua a do
  usuário. Lançamentos e categorias personalizadas mantêm os nomes
  originais — só os rótulos do app e as categorias padrão são traduzidos
  na exibição, sem renomear dados salvos.
- **Página de apresentação** com seletor Português/English/Español.
- Dicionários em `i18n.js` (carregados sob demanda, com cache offline),
  prontos para novos idiomas.

## 1.7.6 (beta) — 2026-12-15

- **Instalar na tela inicial:** nova seção no Manual (“📱 Instalar no
  celular”) com passo a passo para iPhone/Safari (Compartilhar →
  Adicionar à Tela de Início) e Android/Chrome (menu ⋮ → Instalar app),
  card em Ajustes e botão no checklist que abrem modal detectando a
  plataforma e mostrando o passo certo primeiro.
- **Botão “Instalar app” real** no Android/Chrome quando o navegador
  oferece a instalação (`beforeinstallprompt`), sem banner invasivo.
  Quem já abriu pelo ícone vê “Você já está usando o app instalado ✓”.
- Página de apresentação ganhou o passo a passo curto de instalação
  (iOS e Android) na seção “Como começar”.

## 1.7.5 (beta) — 2026-12-15

- **PDF da fatura completo:** o PDF do cartão lista todos os itens de cada
  fatura, mesmo os de meses anteriores ao período filtrado no Extrato (o
  período só escolhe quais faturas entram; os demais filtros não cortam
  itens). A soma dos itens é o total da fatura, com estornos em negativo.
- **Cabeçalho do PDF reorganizado:** resumo único em grade (fatura fechada,
  fatura aberta, limite total e disponível) e, por fatura, faixa com
  status/total, fechamento, vencimento e tabela de colunas fixas e
  alinhadas. Removidos os blocos repetidos de vencimento/status/valor.
- **Descrição sem sufixo duplicado** também nos PDFs (cartão, conta e
  geral) e nas exportações CSV.
- **Seletor no Extrato:** escolha o que extratar — geral do período,
  fatura específica (cartão + mês da fatura), conta bancária ou cartão.
  Fatura sempre completa, no extrato, no PDF e no CSV.

## 1.7.4 (beta) — 2026-12-15

- **Linhas de lançamento em grade fixa:** status/ícone à esquerda,
  descrição e meta no centro (uma linha cada, com reticências) e, à
  direita, valor alinhado com as ações compactas logo abaixo — igual em
  Lançar, Extrato (sem tabela/rolagem lateral), recentes do Início,
  movimentos, fatura, sininho e Fixas. Altura previsível, sem espaços
  mortos; deslizar para pagar/excluir preservado.
- **Botão de feedback** menor e com respiro inferior na lista, para nunca
  cobrir o botão excluir da última linha.
- **Parcela sem sufixo duplicado:** descrições como “Aliança (3/4) (2/2)”
  são corrigidas para um sufixo só, e a geração/edição não volta a duplicar.

## 1.7.3 (beta) — 2026-12-15

- **Feedback direto no Instagram:** removido o canal técnico de bug do modal
  de feedback, de Ajustes e do Manual; suporte e sugestões agora são só
  pela DM do Instagram @usemeucontrole (links de apresentação, privacidade
  e termos atualizados). Nenhuma referência pública à hospedagem do código.

## 1.7.2 (beta) — 2026-12-15

- **Feedback e redes sociais:** botão flutuante discreto 💬 (acima da
  navegação, fora de modais/scanner/login) abre os canais do app — feedback
  na DM do Instagram (@usemeucontrole), seguir no Instagram, página do
  Facebook e GitHub Issues para bug técnico. Card equivalente em Ajustes,
  seção no Manual e links no rodapé da página de apresentação.

## 1.7.1 (beta) — 2026-12-15

- **Sininho com prioridade para vencimentos:** o painel mostra primeiro o
  que está prestes a vencer — atrasados no topo e contas/faturas dos
  próximos 7 dias, do mais urgente, com botão Pagar — e depois as
  novidades de versão, com indicação de lida/não lida.

## 1.7.0 (beta) — 2026-12-15

- **Últimos lançamentos primeiro:** Extrato, lista em Lançar, recentes do
  Início, movimentos de conta/cartão e itens da fatura em ordem decrescente
  (data mais recente no topo; no empate, o criado/editado por último).
- **Sininho com novidades:** toda versão nova aparece no sininho com o resumo
  do que mudou (feed embutido `NEWS`, badge de não lidas, marca como lida ao
  abrir) junto dos vencimentos. Aviso quando o service worker baixa uma
  atualização.

## 1.6.2 (beta) — 2026-12-15

- Responsivo mobile revisado em todas as telas (320–430px): valores não
  quebram mais no meio, hero/KPIs com fonte que escala, linhas de lançamento
  em duas linhas no celular, tabelas com rolagem horizontal intencional,
  chips/botões com área de toque maior, navegação e toast ajustados.

## 1.6.1 (beta) — 2026-12-15

- Leitura de boleto/cupom agora funciona também no iPhone/Safari: leitor
  ZXing (open-source, Apache-2.0) embutido no próprio site, carregado sob
  demanda e guardado no cache offline. Câmera e foto do código decodificam
  QR de cupom e código de barras de boleto/guia no aparelho, sem CDN.
- Mensagens do scanner mais orientativas (enquadramento, luz, distância).

## 1.6.0 (beta) — 2026-12-15

- Leitura de código de barras de boleto/guia (inclusive carnê de IPTU, vários
  em sequência) e QR Code de cupom fiscal (NFC-e) pela câmera, com foto ou
  colando a linha digitável/URL. Preenche valor e vencimento; leitura 100%
  no aparelho, com desfazer em lote.

## 1.5.0 (beta) — 2026-12-15

- **Faturas por mês sem confusão:** "A pagar no mês" agora mostra só o que
  vence naquele mês. A fatura ainda aberta (vence no mês que vem) aparece
  separada como "próxima fatura", sem inflar o total. O saldo disponível
  continua reservando fechada + aberta, com a fórmula explicada na tela.
- **Deslizar nas linhas:** arraste um lançamento para a direita para
  pagar/receber (no cartão, pagar a fatura) e para a esquerda para excluir,
  com Desfazer. Botões continuam disponíveis.
- **Desfazer exclusão** também de meta, conta/cartão e recorrência/fixa.
- **Importação OFX completa:** prévia com duplicados marcados (por FITID ou
  data+valor+descrição+conta), escolha de conta de destino e categoria
  padrão/sugerida, e botão para desfazer a importação.
- **Início mais interativo:** cards e KPIs clicáveis (contas, pendentes,
  faturas, saldo do mês → Dashboard, economia/metas → Metas, categoria →
  Extrato filtrado, cartão → fatura, projeção → mês no Dashboard).
- Removido o campo de Client ID dos Ajustes (sincronização já vem pronta).

## 1.4.0 (beta) — 2026-12-15

- Revisão completa de experiência: tela inicial com cartões de insight
  (quanto pode gastar por dia, vencimentos em 7 dias e alertas de orçamento),
  botão Desfazer ao excluir lançamento ou marcar pago/pendente, repetir
  lançamento com um toque (⧉), aviso de lançamento duplicado, categoria
  sugerida enquanto digita a descrição, valores rápidos no formulário,
  busca sem acento, telas vazias com ação sugerida, limpar filtros no
  Extrato com contagem de resultados, atalho de teclado "N" para lançar e
  melhorias de acessibilidade (rótulos e foco visível).

## 1.3.4 (beta) — 2026-12-15

- Domínio próprio no ar: o app agora vive em https://usemeucontrole.app
  (GitHub Pages com HTTPS; endereço antigo redireciona).

## 1.3.3 (beta) — 2026-12-15

- Ícone do topo do app (logado) agora usa o novo logo dark.

## 1.3.2 (beta) — 2026-12-15

- Logo interno do app (login e tela de bloqueio) atualizado para a nova identidade dark, igual ao ícone.

## 1.3.1 (beta) — 2026-12-15

- Novo logo/ícone do app (versão dark, barras de crescimento) e verificação de propriedade do site no Google Search Console, para a verificação de marca do consentimento.

## 1.3.0 (beta) — 2026-12-15

- Fase beta público: o app já vem configurado para sincronizar com o Google
  (sem o usuário precisar informar Client ID; campo avançado continua em Ajustes).
- Página de apresentação (`apresentacao.html`), privacidade
  (`privacidade.html`) e termos (`termos.html`), com links na entrada e em Ajustes.
- Suporte e sugestões pelo GitHub Issues, com modelos de relato.

## 1.2.0 — 2026-12-15

- Lançar ganhou a pergunta **"Como vai pagar? À vista | Parcelado"**: ao
  escolher Parcelado, abre a quantidade de parcelas e mostra na hora a
  prévia ("O valor total de R$ 1.000,00 será parcelado em 10x de
  R$ 100,00 por mês — primeira em …, última em …"), incluindo a última
  parcela diferente quando há arredondamento. À vista mostra o valor único.
  Lançamento por voz/texto já marca Parcelado quando detecta parcelas.

## 1.1.0 — 2026-12-15

- Confirmações de exclusão (lançamento, conta/cartão, recorrência, meta),
  restauração de backup e fatura zerada agora usam janela própria do app,
  no lugar das janelas nativas do navegador.
- Limite de categoria, aporte em meta, nova categoria, lançamento por texto,
  PIN e Client ID do Google também usam janelas próprias (sem `prompt()`).
- Gastos fixos/recorrentes são gerados de uma vez do mês anterior até
  +6 meses (respeitando exclusões), então Extrato e faturas futuras já
  nascem completos, sem precisar visitar cada mês.
- Numeração de parcela de recorrente é derivada do mês de início do modelo
  e corrigida automaticamente quando divergir (sem duplicar sufixo).
- Avisos rápidos de sucesso (toast), fechar janela com Esc, foco automático
  e melhorias de acessibilidade (diálogo modal, descrição do app).
- Ajustes ganhou o cartão "Privacidade e seus dados", com a versão do app e
  campo para o Client ID do Google.
- Service worker com cache novo e limpeza de caches antigos.
