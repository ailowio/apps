# Runbook: <sintoma em destaque — ex.: "Latência do cálculo de frete > 2 s">

- **Serviço:** … · **Dono:** … · **Última revisão:** AAAA-MM-DD · **Testado em simulação:** AAAA-MM-DD

## 1. Sintoma (como aparece)
Alerta/painel/relato de usuário que dispara este runbook.

## 2. Confirmar (é isto mesmo?)
- Comando/consulta/painel: `…`
- Valor que confirma: `p95 > 2 s por 5 min` · Valor que descarta: `…`
- Checar o que mudou: último deploy, flags, config, tráfego, dependência externa.

## 3. Mitigar (em ordem — do mais barato/seguro ao mais invasivo)
1. Desligar a flag `…` (sem novo deploy) → conferir métrica em N min.
2. Reduzir canário a 0% / voltar tráfego (blue-green).
3. Rollback para `vX.Y.Z`: `…` (tempo medido: __ min).
4. Escalonar capacidade **somente** se o gargalo confirmado for capacidade (não aplicar às cegas).

## 4. Investigar (depois de mitigar)
- Sintoma em 4 dimensões: o quê · desde quando · onde · o que mudou.
- `request_id` → logs → trace do trecho lento. Hipótese ⇒ teste que a refutaria.

## 5. Quando escalar
Critério objetivo (ex.: sem melhora em 15 min; perda de dados; segurança) → contato: **nome / canal**.

## 6. Depois
Postmortem sem culpa (`templates/postmortem.md`); atualizar este runbook se foi insuficiente.
