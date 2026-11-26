# Checklist · Incidente em produção

> Princípio: **mitigar primeiro, entender depois, aprender sempre — sem culpa.** Nunca aplicar mudança direta em produção só porque algo (humano, painel ou IA) sugeriu uma causa *plausível* (PERF-08).

**Incidente:** ____ · **Início:** ____ · **Comandante/dono:** ____ · **Severidade:** ____

## 1. Descrever o sintoma (4 dimensões)
- [ ] **O que** está errado (métrica/comportamento observado)
- [ ] **Desde quando** (horário exato)
- [ ] **Onde** (serviço/rota/região/versão)
- [ ] **O que mudou** (deploy, flag, config, migração, tráfego, dependência externa)

Exemplo: *"p95 de `/checkout` subiu de 300 ms para 2,4 s às 14h10, só na região Sul, logo após o deploy 2.7.1."*

## 2. Mitigar (reduzir impacto)
- [ ] Existe **runbook** para o sintoma? Seguir (OPS-08)
- [ ] Reversão mais barata primeiro: **desligar a flag** / canário a 0% / rollback ensaiado (OPS-05/06)
- [ ] Mudança em produção só com **hipótese + teste que a refutaria**; registrar o que foi feito e quando
- [ ] Comunicar afetados e registrar linha do tempo em tempo real

## 3. Investigar (fato × hipótese × teste)
- [ ] Separar **fato observado** de **hipótese**; para cada hipótese, qual medição confirma/descarta (PERF-15)
- [ ] Usar os 3 pilares: métrica (quanto/quando) → log por `request_id` (o quê) → trace (onde) (OBS-*)
- [ ] **Correlação ≠ causa**: reproduzir/isolar (pausar job em homologação, desviar fração) (PERF-08)
- [ ] Profiler de CPU não vê espera de I/O ⇒ trace (PERF-09)

## 4. Usando IA na investigação (opcional)
- [ ] Recortar logs: janela de tempo + severidade + `request_id`; **amostras**, não 1 milhão de linhas
- [ ] **Sanitizar**: tokens, e-mails, CPF, `Authorization`; revisão manual do trecho (regex não pega nome em campo livre) (IA-04/14)
- [ ] Confirmar política de retenção do fornecedor antes de enviar logs de produção
- [ ] Pedir: (1) descrever mudança **sem interpretar**; (2) 3 hipóteses com evidência a favor/contra; (3) medição que confirma/refuta
- [ ] Tratar a saída como ponto de partida, não como diagnóstico

## 5. Remediar
- [ ] Correção estrutural ou via flag, com plano de contingência (rollback)
- [ ] Teste que reproduz o incidente (vermelho→verde) (TEST-01)
- [ ] Recuperação **medida** (mesmo método de antes) — o ganho precisa aparecer na métrica (PERF-02)

## 6. Postmortem sem culpa (≤ alguns dias após estabilizar)
- [ ] Linha do tempo (IA pode rascunhar; humano valida ordem e causas) (IA-19)
- [ ] 4 perguntas: o que aconteceu · impacto · **por quê** (sequência de condições) · o que mudamos
- [ ] ≥ 3 **ações com dono e prazo** (nada de "ter mais cuidado") (OPS-07)
- [ ] Qual métrica/alerta teria detectado antes? → criar (OBS-11)
- [ ] Runbook atualizado se foi insuficiente (OPS-08); lacunas de instrumentação viram backlog
- [ ] Publicado para a organização (compartilhar aprendizado)
- [ ] Se envolveu segredo: **revogar e rotacionar** (SEC-06)
- [ ] Postmortem gera lição(ões) no registro (`licoes.mjs nova`), com as ações rastreadas até a verificação de eficácia (MC-21, MC-10)
- [ ] Lição generalizável ⇒ mecanismo/regra no harness + `CHANGELOG.md` (MC-12); ver [`aprendizado.md`](aprendizado.md)

Template: [`../templates/postmortem.md`](../templates/postmortem.md)
