---
title: "Git Stash Manager 0.3.0: criar, apagar e limpar stashes sem sair do editor"
date: "2026-12-14"
excerpt: "A versão 0.3.0 completa o ciclo do stash no VS Code: criar, inspecionar, aplicar e apagar. Nesta entrevista, o que mudou, por que a seleção é reiniciada e o que o CI encontrou na primeira execução."
tags: ["VS Code", "Git", "TypeScript", "CI", "Extensões"]
author: "José Sanches"
---

A versão 0.3.0 do Git Stash Manager saiu em 14 de dezembro de 2026. Com ela, a extensão passa a cobrir o ciclo inteiro de um stash dentro do VS Code: criar, inspecionar, aplicar e apagar. A versão também trouxe integração contínua no GitHub Actions, que encontrou um problema logo na primeira execução.

Nesta entrevista, o foco é o que mudou e por quê. Para conhecer a extensão desde o começo, há um artigo de apresentação do Git Stash Manager.

**Onde a extensão estava antes da 0.3.0?**

Foram dois passos. A 0.1.0, de julho, só lia: listava os stashes, mostrava os arquivos alterados e o diff, sem alterar nada no Git. A 0.2.0, também de julho, trouxe as primeiras ações que mexem no *working tree*, Apply e Pop, com confirmação e um tratamento próprio para conflito. Primeiro dava para ver, depois aplicar. Faltava criar e apagar.

**O que entrou na 0.3.0?**

Três ações e o CI:

- **New stash** (`git stash push`), na barra de ferramentas do painel, com mensagem opcional e duas opções: incluir arquivos não rastreados (`--include-untracked`) e manter no *working tree* o que já está no *index* (`--keep-index`).
- **Drop** (`git stash drop`), no painel de detalhes, para apagar um stash.
- **Clear all** (`git stash clear`), na barra de ferramentas, para apagar todos.
- Um pipeline no GitHub Actions que roda em cada pull request e em cada push na `main`.

**O que muda para quem usa?**

Antes, a extensão ajudava a entender e recuperar o que estava guardado, mas criar e limpar stashes ainda exigia o terminal. Agora dá para guardar uma mudança, consultar o que ela contém e descartar o que não serve no mesmo painel, sem trocar de janela.

**Apagar um stash não tem volta. Como isso aparece na interface?**

Drop e Clear all exigem uma confirmação forte. Um diálogo modal avisa que a ação é permanente, e o botão diz exatamente o que vai acontecer: "Delete" para um stash, "Delete all" para todos. O Git só roda depois do clique. Apply e Pop continuam com a confirmação simples, porque não apagam nada que não possa ser recuperado: o Pop só remove o stash quando aplica sem conflito.

**Por que a seleção volta ao início depois de criar ou apagar um stash?**

Porque essas operações mudam a numeração. Quando você cria um stash, ele vira o `stash@{0}` e todos os outros sobem uma posição. Quando você apaga o `stash@{0}`, o antigo `stash@{1}` passa a ser o `stash@{0}`. Se a interface mantivesse a seleção, poderia mostrar os detalhes de uma referência que agora aponta para outro stash. Com a seleção reiniciada, você escolhe de novo a partir da lista atualizada.

**Como essas novas ações foram testadas?**

Com o mesmo método das anteriores: testes de integração que criam repositórios Git descartáveis e rodam as ações contra o Git real. Hoje o projeto tem 26 testes em três arquivos, e 10 deles estão no arquivo que exercita o serviço que executa os comandos Git. Eles verificam, por exemplo, que um stash criado com mensagem aparece na lista com essa mensagem e que o Clear all deixa a lista vazia.

**O que o CI verifica?**

Quatro etapas, em sequência: checagem de tipos, testes, build e empacotamento da extensão com o `vsce`. Se qualquer uma falhar, o pull request fica vermelho e nada entra na `main` até ser corrigido.

**E o que aconteceu na primeira execução?**

Falhou. O script de testes passava o padrão dos arquivos entre aspas, deixando para o runner de testes do Node expandir o glob. Esse recurso só existe em versões mais novas do Node. Na minha máquina passava. No GitHub Actions, configurado com Node 20, o runner não encontrava os arquivos de teste.

A correção foi tirar as aspas e deixar o shell expandir o padrão, o que funciona em qualquer versão. Hoje o script é `node --import tsx --test test/*.test.ts`. Foi a melhor demonstração possível de por que vale ter CI: o primeiro problema que ele pegou era uma diferença de ambiente que eu não teria visto na minha máquina.

**A extensão já pode ser instalada pela loja?**

Ainda não. A 0.3.0 é a versão que vai para a loja de extensões do VS Code, e a publicação está em preparação. Quando sair, o link vai estar na página principal deste portfólio.

**O que vem depois da 0.3.0?**

O plano prevê um painel na barra lateral, com os stashes à mão sem abrir comando nenhum, e a opção de criar uma branch a partir de um stash. Agora que o ciclo de criar, ver, aplicar e apagar está fechado, essas são as próximas ações na lista.

*O Git Stash Manager 0.3.0 é compatível com o VS Code 1.85 ou mais recente.*
