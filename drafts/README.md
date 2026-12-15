# Rascunhos do blog

O site não lê esta pasta: `utils/blogLoader.ts` só carrega arquivos de `content/blog/`.
Os rascunhos seguem a mesma estrutura (`drafts/blog/<idioma>/<slug>/index.md`) e o mesmo frontmatter dos posts publicados.

Para publicar um rascunho, revise a `date` e mova as duas pastas de idioma para `content/blog/`:

```bash
git mv drafts/blog/pt/<slug> content/blog/pt/<slug>
git mv drafts/blog/en/<slug> content/blog/en/<slug>
```
