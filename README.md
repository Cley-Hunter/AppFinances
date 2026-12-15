# Meu Controle Financeiro

App web (PWA) de controle financeiro pessoal, feito para a realidade brasileira:
contas, cartões de crédito com fatura (fechamento/vencimento), parcelas,
estornos, gastos fixos/recorrentes, metas, orçamentos por categoria,
importação (CSV/planilha), backup e relatórios em PDF.

**Privacidade por desenho:** os dados ficam no aparelho do usuário e, se ele
quiser, sincronizam por uma cópia privada no Google Drive dele. Não há
servidor do desenvolvedor recebendo lançamentos.

## Como rodar

É um site estático: basta servir a pasta (ex.: GitHub Pages) e abrir o
`index.html`. A sincronização com o Google Drive já vem configurada;
quem quiser usar o próprio projeto do Google Cloud pode informar um
Client ID em **Mais › Ajustes › Privacidade e seus dados** (ou pelo
parâmetro `?cid=...` na URL).

No ar em **https://usemeucontrole.app** (apresentação em
`/apresentacao.html`, privacidade em `/privacidade.html`, termos em
`/termos.html`). Checklist do beta em `BETA.md`.

## Estrutura

- `index.html` — o app inteiro (HTML + CSS + JS, sem build)
- `manifest.json` — manifesto do PWA
- `sw.js` — service worker (cache offline; incremente a versão do cache a cada publicação)
- `icon-192.png`, `icon-512.png` — ícones

## Roadmap (resumo)

1. **Agora (confiabilidade):** exclusões e confirmações em janelas próprias do
   app, recorrentes gerados com horizonte de 6 meses, numeração de parcelas
   derivada do modelo, backup/restauração testados, onboarding curto.
2. **Beta público:** Client ID embutido (usuário não configura nada), página de
   apresentação, termos de uso e política de privacidade publicados, canal de
   suporte, importação OFX/CSV com prévia e desfazer, métricas de ativação e
   retenção (sem coletar lançamentos).
3. **Comercial:** assinatura (Pix/cartão), Open Finance via parceiro/agregador
   (não é recurso simples: exige governança, consentimento e suporte por
   banco), lançamento assistido (texto/áudio), família/compartilhamento e,
   se a retenção justificar, lojas de aplicativos.

Preço e projeções devem nascer de retenção medida no beta, não de cópia de
concorrentes. Veja `CHANGELOG.md` para o histórico de versões.
