# Histórico de versões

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
