---
title: "Por que o iframe do Portal do Parceiro não abria?"
date: "2026-12-10"
excerpt: "O navegador bloqueava o iframe, o build publicado estava desatualizado e o token vinha de outra API. O que foi preciso para testar as novas telas dentro do Carga Pontual."
tags: ["Frontend", "Iframe", "Autenticação", "Migração"]
author: "José Sanches"
---

Na primeira rodada de testes, o novo Portal do Parceiro não abria dentro do Carga Pontual. Abrir a mesma URL em outra aba ajudou a avançar no diagnóstico. Fora do iframe, o navegador carregava a página, mas o portal ainda exibia seu próprio menu e a tela de Veículo aparecia como “em construção”. Mesmo com o build certo, restava saber se a API do portal aceitaria a credencial enviada pelo sistema legado.

O plano era substituir as telas aos poucos, começando por Motorista e Veículo. Os clientes continuariam entrando no Carga Pontual e acessando as mesmas opções de menu. O sistema já abria as telas do Checklist em iframes, então a equipe reaproveitou esse mecanismo. Para encaixar o portal nesse fluxo, era preciso fazer o navegador aceitar a incorporação, carregar a versão certa da aplicação e aproveitar a sessão que o usuário já tinha iniciado.

## Um sintoma, três causas

**A política do servidor bloqueava o iframe.** A resposta do portal incluía `X-Frame-Options: SAMEORIGIN`. Como o Carga Pontual e o portal estavam em origens diferentes, o navegador recusava a incorporação. Abrir a página diretamente funcionava porque ali não havia iframe. A configuração proposta usava `Content-Security-Policy` com `frame-ancestors` para indicar explicitamente qual origem poderia incorporar o portal. A aplicação dessa política ficou com a equipe de infraestrutura. [MDN sobre `frame-ancestors`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors)

**O ambiente servia um build anterior.** A versão disponível ainda não tinha o modo incorporado nem a tela de Veículo. A navegação direta mostrou o segundo problema sem depender da liberação do iframe. Assim dava para conferir a versão publicada e o layout antes de retomar o teste dentro do Carga Pontual.

**O token pertencia ao Checklist.** O legado já sabia montar a URL de um iframe autenticado, mas enviava a credencial que usava para as telas do Checklist. A API do portal esperava seu próprio token. Liberar a incorporação e atualizar o build permitia chegar à tela certa. Para carregar os dados, ainda era preciso resolver a autenticação.

## Como a sessão chegava ao portal?

Na entrada pelo iframe, o portal lia o token da URL e removia o parâmetro imediatamente, substituindo a entrada atual no histórico. A API validava a credencial antes de o portal exibir dados. A sessão ficava no `sessionStorage`, assim como a indicação de que o portal estava em modo incorporado. Ao abrir um cadastro ou voltar à lista, o usuário continuava vendo só o conteúdo da tela. Remover o token do endereço reduzia a exposição no navegador, e a requisição inicial ainda levava o valor na URL. Por isso, essa passagem foi tratada como temporária. [MDN sobre `history.replaceState()`](https://developer.mozilla.org/en-US/docs/Web/API/History/replaceState)

O modo incorporado também mudou o que acontecia quando a sessão expirava. No portal aberto diretamente, um `401` levava à tela de login. Dentro do Carga Pontual, a resposta apagava a credencial e orientava o usuário a entrar novamente no sistema principal. As permissões continuavam valendo. Um perfil sem acesso de visualização via um aviso no próprio iframe.

## Quanto o login podia esperar pela nova API?

Naquele momento, a API do portal só emitia um token mediante login com usuário e senha. Como medida temporária, o legado fazia essa segunda autenticação depois de aceitar a senha no Carga Pontual e guardava apenas o token resultante na sessão. A conexão tinha um limite de **3 segundos**, dentro de um prazo total de **5 segundos**. Se a API do portal recusasse o login ou ficasse indisponível, o acesso ao Carga Pontual seguia, mas a sessão ficava sem o token do portal.

Esse caminho dependia de uma senha informada no login. Quem entrava por AD Microsoft, OAuth ou pela função **Conectar Usuário** ainda precisava da integração definitiva. A rota planejada permitiria à API emitir a credencial do portal a partir de uma sessão já autenticada no legado. Outra proposta em aberto era manter um único iframe e passar a credencial por mensagem entre as janelas, com verificação de origem. A rota resolveria a emissão do token. A mensagem mudaria o caminho dele até o navegador, dispensando o parâmetro na URL. [MDN sobre `window.postMessage()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage)

## O que foi liberado para teste?

A entrega de 8 de dezembro de 2026 acrescentou **75 testes**, levando a suíte do portal a **432**. Entre os cenários estavam a entrada com token válido, inválido e ausente, a remoção do parâmetro da URL, a navegação dentro do iframe e o tratamento de `401` nos dois modos. A equipe também validou as permissões da aba de documentos. O histórico de motorista e veículo ficou disponível com dados simulados, à espera das consultas da API. A liberação pelo servidor e a configuração dos menus no legado ainda estavam pendentes.

Se o sintoma voltar numa próxima tela, abrir a rota do portal diretamente, sem o token na URL, permite verificar o build sem depender da política de incorporação. Com o iframe carregado, a resposta da API ajuda a verificar a sessão. Separar esses testes permitiu entender por que a página falhava em momentos diferentes, antes de renderizar, ao mostrar uma versão antiga ou ao tentar carregar os dados.

---

*Estudo de caso baseado na [entrevista técnica sobre a integração do Portal do Parceiro](https://orchestrator.inc/artifact/7x3f72xqnuxh72mizn3yayzla6).*
