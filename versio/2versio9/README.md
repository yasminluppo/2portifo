Atividade Teórica 01
Conhecendo ferramentas e termos da Entrega Contínua
Nome	Yasmin Luppo	Turma	3DS
Data	06/05/26	Professor(a)	João 

Objetivo: Compreender, de forma simples, para que servem GitHub Actions, Docker, Kubernetes, Secrets, Rollback, Canary Release e Blue-Green Deployment.
Entrega: Responder às questões deste documento individualmente ou em dupla, conforme orientação do professor.

1. Introdução simples
Entrega Contínua é uma prática usada para deixar um sistema sempre preparado para ser entregue aos usuários. Para isso, algumas ferramentas e estratégias ajudam a automatizar, organizar e proteger o processo de entrega.
Pense no processo de software como uma sequência:
Criar o código  →  Testar  →  Preparar  →  Publicar  →  Corrigir se der problema
2. Resumo dos conceitos
Termo	Para que serve?	Exemplo simples
GitHub Actions	Automatizar tarefas dentro do GitHub.	Executar uma verificação quando alguém envia código.
Docker	Empacotar a aplicação com o que ela precisa para funcionar.	Levar o sistema em uma “caixa” pronta.
Kubernetes	Gerenciar vários containers em execução.	Controlar várias cópias de uma aplicação.
Secrets	Guardar informações sensíveis com segurança.	Senhas, tokens e chaves de API.
Rollback	Voltar para uma versão anterior.	A versão nova falhou, então voltamos para a antiga.
Canary Release	Liberar uma nova versão para poucos usuários primeiro.	Apenas 5% dos usuários testam a nova versão.
Blue-Green Deployment	Usar dois ambientes: um antigo e um novo.	Azul está em uso; verde recebe a nova versão.
3. Atividade A - Complete as frases
Use as palavras do quadro para completar as frases.
GitHub Actions | Docker | Kubernetes | Secrets | Rollback | Canary Release | Blue-Green Deployment
1. GitHub Actions serve para automatizar tarefas dentro do GitHub.
2. Docker serve para empacotar uma aplicação com suas dependências.
3. Secrets   protege senhas, tokens e chaves de acesso.
4. Rollback é usado para voltar para uma versão anterior do sistema.
5. Canary Release libera a nova versão para poucos usuários primeiro.
6. Blue-Green Deployment usa dois ambientes, um com a versão antiga e outro com a nova.
7. Kubernetes  ajuda a gerenciar vários containers em execução.
4. Atividade B - Ligue os conceitos
Termo	Função
1. GitHub Actions	(5) Voltar para uma versão anterior
2. Docker	(4) Guardar senhas e tokens com segurança
3. Kubernetes	(1) Automatizar tarefas no GitHub
4. Secrets	(2) Empacotar a aplicação com suas dependências
5. Rollback	(6) Liberar a nova versão para poucos usuários primeiro
6. Canary Release	(7) Usar dois ambientes, um antigo e um novo
7. Blue-Green Deployment	(3) Gerenciar vários containers
5. Atividade C - Verdadeiro ou falso
(V) GitHub Actions pode executar tarefas automaticamente quando o código é enviado ao GitHub.
(F) Docker serve para guardar senhas de banco de dados.
(V) Kubernetes ajuda a controlar containers em execução.
(F) Secrets devem ser escritos diretamente no código-fonte.
(V) Rollback é usado quando precisamos voltar para uma versão anterior.
(V) Canary Release libera uma nova versão primeiro para um grupo pequeno de usuários.
(V) Blue-Green Deployment trabalha com dois ambientes para facilitar a troca de versão.
6. Atividade D - Responda com suas palavras
1. Para que serve o GitHub Actions?
Serve para criar fluxos de trabalho automáticos, como testar o código toda vez que alguém faz um envio (push) ou preparar a publicação do sistema sem precisar fazer isso manualmente. 
2. Por que não devemos colocar senhas diretamente no código?
Porque o código pode ser lido por outros Pessoa, o que exporia dados sensíveis e facilitaria invasões ou vazamentos de segurança.
3. O que significa fazer rollback? 
Significa desfazer uma atualização que deu errado, revertendo o sistema para o estado anterior que estava funcionando corretamente.
4. Por que o Docker pode ajudar na entrega de software?
Porque ele garante que o programa vai rodar exatamente da mesma forma em qualquer computador, pois "empacota" tudo o que o sistema precisa dentro de um container, evitando o erro clássico do "na minha máquina funciona". 
7. Fechamento
Complete a frase final:
As ferramentas e estratégias estudadas ajudam a entregar software de forma mais segura e organizada. 