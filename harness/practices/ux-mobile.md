# 15 · UX para apps mobile (`UXM`)

**Origem:** decisões de produto do usuário (nov/2026), válidas para **todos** os apps mobile/PWA de `D:\apps` (não só o ailow-cloud). *(adaptação do harness, não vem do curso)*

## Por quê

- O público-alvo tem pouca afinidade com tecnologia: a interface deve se comportar como app nativo, previsível, sem surpresas.
- Gestos e botões do sistema (voltar, puxar para atualizar, teclado) não podem tirar o usuário do contexto nem destruir o que ele estava fazendo.

## Regras

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| UXM-01 | OBRIGATÓRIO | **Sem scroll de página.** A tela tem altura fixa (`100dvh`); o scroll existe só dentro de componentes (lista, tabela, modal) ou quando pedido explicitamente. | A |
| UXM-02 | OBRIGATÓRIO | **Sem pull-to-refresh/overscroll** (`overscroll-behavior: none`; nenhum gesto de cima para baixo recarrega a página). | A |
| UXM-03 | OBRIGATÓRIO | **Botão Voltar do Android nunca sai do app.** Ele retrocede um passo (modal → tela → módulo → início); na raiz permanece no app. Sair só pelo botão home ou troca de app. O voltar do sistema substitui a necessidade de botão "Início" (basta uma seta). | A |
| UXM-04 | OBRIGATÓRIO | **Teclado e layout estáticos:** erros (ex.: senha errada) aparecem como **toast**, nunca como bloco que empurra a tela ou move o teclado. | A |
| UXM-05 | OBRIGATÓRIO | **Teclado numérico vibra** a cada toque (`navigator.vibrate`, com checagem de suporte). | A |
| UXM-06 | OBRIGATÓRIO | **Logout/troca de usuário** sempre acessível (ex.: menu no nome do usuário). | A |
| UXM-07 | RECOMENDADO | **Transição leve** (SVG + CSS animado, ex.: logo) ao entrar, sair e trocar de usuário; respeita `prefers-reduced-motion`. | A |
| UXM-08 | OBRIGATÓRIO | **Paleta única** derivada da cor do "A" da logo, em tokens; tipografia e logo coerentes. Modo dark em **cinza chumbo**; azul apenas como cor secundária. | A |
| UXM-09 | OBRIGATÓRIO | **Listas longas paginadas** (sem scroll infinito pesado) e com **busca ampla** (código, nome, preço; caracteres soltos/fuzzy). | A |
| UXM-10 | RECOMENDADO | **Menus de módulo como grade de ícones** (estilo home do iPhone, 3 colunas); **CRUD completo** nas entidades; **wizards** para cadastros, com botão primário e secundário visualmente distintos; **modal de detalhe** ao tocar num item; date picker no tema do app (nunca o nativo cinza). | A |
| UXM-11 | OBRIGATÓRIO | **Sem overflow horizontal** em 360 px, nos temas claro e escuro; medir `scrollWidth > clientWidth` no navegador (lição L-0015). | A |

## Como provar (evidência)

- E2E Playwright em 360×640 por regra mensurável: sem scroll de página (`document.scrollingElement.scrollHeight <= innerHeight`), Voltar não sai do app (`history`), toast de erro não altera a altura do viewport, vibração chamada por toque (spy em `navigator.vibrate`).
- Constante escrita à mão não conta como evidência (L-0017).
