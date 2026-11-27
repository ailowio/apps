// Funções puras usadas pelo check-harness.mjs e pelo skills.mjs (ADR-002). Testes: test-harness.mjs.

/** Alvos de links markdown relativos (sem http, âncora pura ou mailto), sem o #fragmento. */
export function linksRelativos(texto) {
  const out = [];
  for (const m of texto.matchAll(/\]\((?!https?:|#|mailto:)([^)\s]+)\)/g)) {
    const alvo = m[1].split("#")[0];
    if (alvo) out.push(alvo);
  }
  return out;
}

const escapar = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Termos da lista que aparecem no texto como palavra inteira (sem diferenciar caixa). */
export function termosPrivados(texto, termos) {
  const achados = [];
  for (const termo of termos) {
    const t = termo.trim();
    if (!t) continue;
    const re = new RegExp(`(^|[^\\p{L}\\p{N}_])${escapar(t)}(?=$|[^\\p{L}\\p{N}_])`, "iu");
    if (re.test(texto)) achados.push(t);
  }
  return achados;
}

/** Padrões pessoais genéricos: e-mail real e pasta de usuário do Windows com nome próprio. */
export function padroesPessoais(texto) {
  const achados = [];
  for (const m of texto.matchAll(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g)) {
    const e = m[0].toLowerCase();
    if (/^(noreply|no-reply)@/.test(e) || /@(example|exemplo)\./.test(e) || /@users\.noreply\.github\.com$/.test(e)) continue;
    if (/@\d/.test(e) || /\.(png|svg|jpe?g|webp)$/.test(e)) continue;
    achados.push(m[0]);
  }
  for (const m of texto.matchAll(/[A-Za-z]:[\\/]+Users[\\/]+([^\\/\s`'"<>)]+)/gi)) {
    const nome = m[1].toLowerCase();
    if (["usuario", "usuário", "user", "public", "default", "x"].includes(nome)) continue;
    achados.push(m[0]);
  }
  return achados;
}

/** Nome de comando/skill: minúsculas ASCII, números e hífen. */
export const nomeValido = (n) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(n);

/** Lê name/description do frontmatter (aceita description em bloco `>`/`|`). */
export function frontmatter(texto) {
  const m = texto.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const linhas = m[1].split(/\r?\n/);
  const fm = {};
  for (let i = 0; i < linhas.length; i++) {
    const kv = linhas[i].match(/^([A-Za-z_-]+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (/^[>|][-+]?$/.test(v)) {
      const bloco = [];
      while (i + 1 < linhas.length && /^\s+\S/.test(linhas[i + 1])) bloco.push(linhas[++i].trim());
      v = bloco.join(" ");
    }
    fm[kv[1]] = v.replace(/^["']|["']$/g, "");
  }
  return fm;
}

/** Problemas de um SKILL.md: frontmatter, nome igual à pasta, nome ASCII, description. */
export function validarSkill(texto, pasta) {
  const fm = frontmatter(texto);
  if (!fm) return ["sem frontmatter (--- name/description ---)"];
  const p = [];
  if (!fm.name) p.push("sem name");
  else {
    if (!nomeValido(fm.name)) p.push(`name inválido "${fm.name}" (use minúsculas ASCII e hífen)`);
    if (fm.name !== pasta) p.push(`name "${fm.name}" diferente da pasta "${pasta}"`);
  }
  if (!fm.description) p.push("sem description");
  return p;
}

/** Validação mínima do comando TOML do Gemini: description e prompt presentes. */
export function validarToml(texto) {
  const p = [];
  if (!/^\s*prompt\s*=\s*("""|"|')/m.test(texto)) p.push("sem prompt");
  if (!/^\s*description\s*=\s*"/m.test(texto)) p.push("sem description");
  return p;
}

export const SECOES_FICHA = ["O que é", "Para que vamos usar", "Como instalar", "Como conferir", "Erros comuns"];

/** Seções obrigatórias que faltam numa ficha de ambiente. */
export function validarFicha(texto) {
  return SECOES_FICHA.filter((s) => !new RegExp(`^##\\s+${escapar(s)}(?=$|[^\\p{L}\\p{N}])`, "mu").test(texto));
}

/** Caminhos `harness/...md` citados num arquivo (para conferir que existem). */
export function refsHarness(texto) {
  return [...new Set([...texto.matchAll(/harness\/[\w./-]+?\.md\b/g)].map((m) => m[0]))];
}
