# Niver da Vitória

Uma estante com 3 livros. Ao tocar em um livro ele abre e mostra a mensagem.

## Editar as mensagens

Edite o arquivo `mensagens.json`:

- `aniversariante`: o nome que aparece no topo
- `livros[]`: os 3 livros, cada um com:
  - `titulo`: o texto da lombada, da capa e do topo da página
  - `subtitulo`: texto pequeno na capa (opcional)
  - `cor`: a cor do livro, em hex
  - `texto`: a mensagem (`\n` quebra a linha, `\n\n` cria um parágrafo)
  - `assinatura`: aparece no canto de baixo (opcional)

Textos longos rolam dentro da página.

## Testar

O navegador não deixa ler o JSON se você abrir o `index.html` direto com dois cliques, então use um servidor local:

```bash
python3 -m http.server 8000
```

Depois abra http://localhost:8000. Para ver no celular (na mesma rede wi-fi), use `http://<ip-do-pc>:8000`.

## Publicar

Dá para hospedar de graça, porque são só arquivos estáticos: GitHub Pages, Netlify Drop (é só arrastar a pasta) ou Vercel.
