# Página pessoal

Página para divulgar meus projetos. Feita em HTML, CSS e JavaScript puros: não precisa instalar nada nem compilar.

| Arquivo | O que tem |
|---|---|
| `index.html` | Textos, links e projetos |
| `style.css` | Cores e visual |
| `script.js` | Efeito de digitação, menu do celular e filtro de projetos |
| `img/` | Coloque aqui sua foto e as imagens dos projetos |

A pasta `_outros-modelos/` guarda os modelos não escolhidos. Ela está no `.gitignore`, então não vai para o GitHub, e pode ser apagada.

## O que preencher no `index.html`

- `Seu Nome` e `Seu Nome Aqui`: título da aba, início e rodapé
- `seu-nome`: menu e barra do terminal
- `seu-usuario`, `seu-canal` e os `href="#"`: links das redes e dos projetos
- `seu-email@exemplo.com`: contato (aparece duas vezes na mesma linha)
- Textos entre `[colchetes]` e `Tecnologia 1`, `Tecnologia 2`...
- Imagens de `placehold.co`: são só exemplos

### Adicionar um projeto

Copie um bloco `<article class="card">` inteiro e troque textos, links e imagem.

O `data-categoria` do card precisa ser igual ao `data-filter` de um dos botões (`site`, `jogo`, `app`, `outro`). Para criar uma categoria, adicione um botão com um novo `data-filter`.

### Imagens

Salve em `img/` e use `src="img/meu-jogo.png"`. A proporção 16:9 fica melhor nos cards; a foto fica melhor quadrada.

### Cores

Ficam no começo do `style.css`, no bloco `:root`. Para trocar o verde, mude `--accent`.

## Publicar no GitHub Pages

1. Crie um repositório vazio. Com o nome `seu-usuario.github.io`, o site fica em `https://seu-usuario.github.io`; com outro nome, em `https://seu-usuario.github.io/nome-do-repo`.
2. Envie os arquivos:

   ```bash
   git init
   git add .
   git commit -m "Primeira versão da página"
   git branch -M main
   git remote add origin https://github.com/seu-usuario/seu-usuario.github.io.git
   git push -u origin main
   ```

3. No GitHub: **Settings → Pages → Source: Deploy from a branch**, escolha `main` e `/ (root)`, e salve. O site costuma entrar no ar em poucos minutos.
