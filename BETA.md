# Checklist da fase beta público

## Feito no código (v1.3.0 beta)

- [x] Client ID do Google embutido: usuário entra e sincroniza sem configurar nada
- [x] Página de apresentação: `apresentacao.html`
- [x] Privacidade e termos publicados: `privacidade.html`, `termos.html`
      (links na tela de entrada e em Ajustes)
- [x] Suporte/feedback: GitHub Issues com modelos de relato e sugestão
- [x] Repositório com descrição e homepage apontando para a apresentação

## Falta fora do código (responsável: Cleyton, com ajuda da Muse)

- [x] **Google Cloud — tela de consentimento OAuth publicada** (2026-12-15: marca preenchida com nome, logo, apresentação, privacidade e termos; status **Em produção**, tipo Externo)
      (Google Auth Platform › Público-alvo: Externo → Publicar app).
      O escopo usado (`drive.appdata`) é classificado como não sensível,
      então não exige revisão de escopo; sem publicar, só usuários de teste
      cadastrados conseguem entrar. Conferir também nome/logo do app e as
      origens JavaScript autorizadas (`https://usemeucontrole.app` e, na transição, `https://cley-hunter.github.io`).
      Pendente opcional: **verificação de marca** no Google para o nome/logo novos aparecerem na tela de consentimento (botão "Verificar marca" na página de marca).
- [ ] **Testar com uma segunda conta Google** (de outra pessoa) o fluxo completo:
      entrar, sincronizar, lançar no celular e ver no computador.
- [x] **Domínio próprio** (2026-12-15: usemeucontrole.app registrado na
      Hostinger, DNS apontando para o GitHub Pages, HTTPS ativo e endereço
      antigo redirecionando; falta atualizar origens/URLs no Google Cloud e
      links de Instagram/Facebook).
- [ ] **Revisão jurídica** de termos/privacidade (LGPD) antes de cobrar ou
      divulgar em escala; definir responsável e e-mail de suporte dedicado.
- [ ] **Divulgação do beta fechado**: convidar 5–20 pessoas, acompanhar
      ativação (configurou? lançou na primeira semana?) e retenção de 30 dias.
- [ ] **Decidir modelo comercial** só com dados de retenção: preço, Pix/cartão,
      o que é grátis e o que é pago. Open Finance e lojas ficam para depois.

## Critério para sair do beta

Retenção de 30 dias saudável nos convidados, suporte sob controle e
backup/restauração testados por usuários reais.

## Roadmap — ideias aprovadas pelo Cleyton

- [x] **Dividir gasto e avisar pelo WhatsApp** (ideia dele, 2026-12-15;
      entregue na v1.9.0):
      marcar "dividir com" num lançamento, calcular a parte de cada um,
      mostrar quem deve pra quem no mês e botão "Avisar no WhatsApp" que
      abre o WhatsApp do próprio usuário com a mensagem pronta (sem número
      do app, sem servidor, sem custo — mantém a promessa de privacidade).
      Etapas futuras, só com receita/estrutura: notificação push no app
      instalado e, por último, WhatsApp oficial do app (exige número, API
      oficial da Meta, modelos aprovados e custo por conversa).
