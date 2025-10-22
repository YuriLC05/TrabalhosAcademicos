# Projeto - Trabalhos Acadêmicos

Repositório com site estático contendo:
- `index.html`
- `trabalhos.html`
- `style.css`
- `script.js`

Este README descreve como inicializar o repositório Git localmente e subir (push) para o GitHub usando PowerShell.

## Passos (PowerShell)

Opção A — com GitHub CLI (`gh`) (mais simples):

1. Abra o PowerShell e vá para a pasta do projeto:

```powershell
cd 'c:\Users\Admin\Desktop\Projeto - Trabalhos Academicos'
```

2. Inicialize, commit e crie o repo remoto, enviando o código:

```powershell
git init
git add .
git commit -m "Initial commit"
# substitua NOME-DO-REPO pelo nome que quiser
gh repo create NOME-DO-REPO --public --source=. --remote=origin --push
```

Opção B — sem `gh` (manual via site do GitHub):

1. Crie o repositório no GitHub pela interface web. Copie a URL do repositório (HTTPS): `https://github.com/SEU_USUARIO/NOME-DO-REPO.git`.

2. No PowerShell, ainda na pasta do projeto, rode:

```powershell
git init
git add .
git commit -m "Initial commit"
git branch -M main
# substitua a URL abaixo pela URL do seu repo no GitHub
git remote add origin https://github.com/SEU_USUARIO/NOME-DO-REPO.git
git push -u origin main
```

## Observações
- Substitua `SEU_USUARIO` e `NOME-DO-REPO` pelos seus valores reais.
- Se receber erro de autenticação ao `git push`, configure suas credenciais GitHub (token pessoal para HTTPS ou chave SSH).
- Se quiser um repositório privado, use `--private` com `gh repo create` ou crie como privado via web.

## Recursos úteis
- GitHub Docs: https://docs.github.com/
- GitHub CLI: https://cli.github.com/

Boa sorte! Se quiser, eu posso também gerar um comando pronto substituindo o nome do repositório para você.