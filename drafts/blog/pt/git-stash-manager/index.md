---
title: "Git Stash Manager: uma entrevista sobre a extensão que mostra o que ficou guardado no stash"
date: "2026-12-14"
excerpt: "Uma conversa sobre o Git Stash Manager, extensão para VS Code que lista os stashes, mostra os arquivos e o diff de cada um e só mexe no Git depois de uma confirmação."
tags: ["VS Code", "Git", "TypeScript", "React", "Extensões"]
author: "José Sanches"
---

O `git stash` é um daqueles comandos que todo mundo usa e quase ninguém revisita. Você guarda uma mudança pela metade, troca de branch, resolve outra coisa e, semanas depois, encontra `stash@{0}`, `stash@{1}` e `stash@{2}` sem lembrar o que existe em cada um. O Git Stash Manager nasceu desse incômodo. É uma extensão para VS Code que lista os stashes do repositório, mostra os arquivos alterados e o diff completo de cada um, sem sair do editor.

Esta entrevista conta como a extensão foi pensada, por que a primeira versão só podia ler e quais decisões tornaram seguro deixar ela mexer no Git.

**O que é o Git Stash Manager, em uma frase?**

Um inspetor visual de stashes dentro do VS Code. Ele ajuda a encontrar e entender os stashes do repositório, inclusive os que aparecem durante um merge, pull ou rebase, sem precisar abrir o terminal.

**O `git stash` existe há anos. Por que fazer uma extensão?**

Porque, no dia a dia, o stash funciona como uma caixa fechada. Para saber o que tem lá, você roda `git stash show`, depois `--stat`, depois `--patch`, e monta a imagem na cabeça. Quando são cinco ou seis stashes, isso vira arqueologia. Eu queria abrir uma lista, clicar num item e ler o diff do mesmo jeito que leio um code review.

**Como a extensão é organizada por dentro?**

Em duas partes que não se misturam. O *extension host* roda em Node dentro do VS Code: ele executa o Git, interpreta a saída e usa as APIs do editor. A interface é um *webview* em React, que desenha a lista, os detalhes e o diff. As duas conversam por mensagens com tipos definidos num único arquivo compartilhado. A interface pede "liste os stashes" ou "aplique este", e o host responde com os dados ou com um erro.

**Por que separar o Git da interface com tanto rigor?**

Por segurança e para conseguir testar. O Git nunca é executado a partir do webview. Toda a lógica que fala com o Git fica no host, e isso deixa a parte sensível pequena e fácil de testar sem subir interface nenhuma.

**A primeira versão só lia os stashes. Por que começar assim?**

A 0.1.0 listava os stashes com referência, branch e mensagem, mostrava os arquivos alterados e o diff em dois modos: lado a lado (*Split*) e unificado, parecido com o GitHub. Os arquivos podem ser recolhidos. Acima de 400 linhas, o arquivo já abre recolhido, e acima de 4.000 a extensão pede confirmação antes de desenhar, para o webview não travar.

Começar só lendo foi uma escolha. Uma ferramenta que altera o seu *working tree* precisa ganhar confiança antes. Se a primeira versão nunca muda o estado do Git, você pode instalar e usar sem medo, e o resto foi construído em cima disso.

**Quando chegou a hora de alterar o Git, como você cuidou da segurança?**

Em duas camadas. A técnica: todo comando Git roda com `execFile`, com os argumentos passados como lista, sem montar uma string de shell. Uma mensagem de stash ou um nome de arquivo não tem como virar comando. Além disso, toda referência é validada contra o formato `stash@{N}` antes de chegar ao Git.

A camada de interação: nenhuma ação que muda o estado roda sem confirmação. Aplicar um stash pede confirmação. Apagar pede uma confirmação mais forte, num diálogo modal que diz que a ação é permanente.

**O que dá para fazer com a extensão hoje?**

Cinco ações, cada uma ligada a um comando do Git:

| Ação | Comando | O que acontece |
| --- | --- | --- |
| Apply | `git stash apply` | Aplica as mudanças e mantém o stash. |
| Pop | `git stash pop` | Aplica e remove o stash, se não houver conflito. |
| New stash | `git stash push` | Cria um stash, com mensagem opcional, arquivos não rastreados e opção de manter o *index*. |
| Drop | `git stash drop` | Apaga um stash. |
| Clear all | `git stash clear` | Apaga todos os stashes. |

Apply e Pop pedem confirmação. Drop e Clear all, por serem destrutivos, exigem a confirmação forte.

**Aplicar um stash é onde aparecem os conflitos. Como a extensão trata isso?**

Esse foi um dos pontos de que mais gostei de resolver. Quando um `stash apply` dá conflito, o Git retorna um código de erro, mas a operação não falhou: as mudanças entraram no arquivo com os marcadores de conflito, e no `pop` o Git mantém o stash de propósito. Mostrar isso como erro levaria a pessoa a achar que perdeu alguma coisa.

Por isso a extensão separa três resultados: aplicou sem conflito, aplicou com conflito ou foi bloqueada. O conflito gera um aviso, os marcadores ficam no arquivo e o stash é preservado. O bloqueio, quando o Git avisa que mudanças locais seriam sobrescritas e não aplica nada, aparece como erro. Quem decide entre conflito e bloqueio é uma função pura que lê a saída do Git, e por isso ela tem testes próprios.

**Como estão os testes?**

São 26, em três arquivos, rodando no runner nativo do Node com TypeScript. Uma parte testa os parsers: a saída do `git stash list`, do `--stat` e o classificador de conflito. A outra parte, a que me dá mais segurança, cria repositórios Git descartáveis, faz commits, cria stashes e roda as ações contra o Git real. Assim dá para verificar que um `pop` com conflito mantém o stash e escreve os marcadores, e que um apply bloqueado lança erro em vez de ser tratado como conflito.

**Qual é a stack?**

TypeScript nas duas pontas. A interface usa React 18 com Vite, e o host é compilado com `tsc`. O webview usa as variáveis de tema do próprio VS Code, então a extensão acompanha o tema claro ou escuro de quem usa e parece parte do editor.

**O que vem depois?**

O plano do projeto prevê um painel na barra lateral, com os stashes à mão sem abrir comando nenhum, e a opção de criar uma branch a partir de um stash. Antes disso, o próximo passo é a publicação na loja de extensões do VS Code.

**Se tivesse que resumir o projeto?**

Uma ferramenta que mexe no Git de outra pessoa precisa merecer confiança. Rodar sem shell, validar referências, separar a lógica da interface, tratar conflito como resultado e não como falha, confirmar antes de apagar e testar contra um Git de verdade são decisões que servem para a mesma coisa: nada acontece com o código de quem usa sem que essa pessoa tenha pedido.

*O Git Stash Manager está na versão 0.3.0 e em preparação para publicação no Visual Studio Marketplace.*
