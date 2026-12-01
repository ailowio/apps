# Docker (opcional: só quando o projeto pedir)

## O que é
O Docker é uma **"marmita" para programas**: empacota o app com tudo de que ele precisa (banco de dados, versões, configurações) num *container*, que roda igual em qualquer computador. Acaba com o "na minha máquina funciona".

## Para que vamos usar
- Subir um banco de dados (ex.: Postgres) no seu computador sem instalá-lo de verdade.
- Ensaiar o app do jeito que ele vai rodar em produção.

**No começo você não precisa dele.** Os projetos iniciantes do catálogo usam serviços gratuitos na nuvem (Supabase, Vercel, Netlify), sem Docker. O agente avisa quando chegar a hora.

## Como instalar
**Windows** (PowerShell):
```powershell
winget install --id Docker.DockerDesktop -e --source winget
```
No Windows, o Docker Desktop usa o **WSL 2** (um Linux dentro do Windows). A instalação do WSL pode pedir reinício e, em alguns PCs, ativar a virtualização na BIOS. Faça isso com calma, num momento em que puder reiniciar.

**macOS e Linux:** <https://docs.docker.com/get-started/get-docker/>.

## Como conferir
```bash
docker --version
docker run --rm hello-world
```
O segundo comando baixa uma imagem de teste e imprime "Hello from Docker!".

## Erros comuns
- **"Docker Desktop is starting…" para sempre / erro de WSL:** reinicie o PC; confira em *Configurações → Recursos* se a virtualização está ativa. Lição real do harness: [L-0013](../../aprendizado/licoes/2026-11-11-L-0013-wsl2-install-no-windows-abriu-bios-e-travou-docker.md).
- **O PC ficou lento:** o Docker Desktop pode ficar aberto em segundo plano; feche-o quando não estiver usando e desligue "Start Docker Desktop when you sign in" nas configurações.
