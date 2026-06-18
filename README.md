# EcoPrato

## Contexto do Projeto

O **EcoPrato** é uma aplicação web no formato de marketplace que conecta estabelecimentos do setor alimentício, como restaurantes, padarias e hortifrutis, a consumidores interessados em comprar excedentes de produção diária com desconto. A plataforma também facilita a doação rápida desses alimentos para ONGs locais.

Diariamente, toneladas de alimentos em boas condições de consumo são descartadas por estabelecimentos comerciais porque não foram vendidos até o final do expediente. Esse desperdício gera prejuízo financeiro para comerciantes, impacto ambiental negativo e deixa de contribuir com pessoas em situação de insegurança alimentar.

O sistema foi pensado para ajudar estabelecimentos a publicarem excedentes de forma rápida, controlarem quantidade, preço, status de pedidos e registrarem vendas ou doações realizadas.

## Visão Geral do Sistema

- **Nome da aplicação:** EcoPrato
- **Tipo:** Plataforma web / marketplace
- **Público principal:** Estabelecimentos alimentícios com excedentes diários
- **Usuário foco:** Francisco, gerente de uma padaria de bairro
- **Objetivo:** Reduzir desperdício de alimentos, recuperar parte do prejuízo com excedentes e facilitar doações para ONGs locais

## Persona

### Francisco, 35 anos

Francisco é gerente de uma padaria de bairro que também vende lanches prontos e refeições rápidas no fim da tarde. Possui ensino médio completo e cursos rápidos de atendimento ao cliente, controle de estoque e gestão básica de vendas.

Ele se considera uma pessoa prática, responsável e preocupada em evitar desperdícios. Valoriza soluções objetivas, bom atendimento e acredita que alimentos em boas condições não deveriam ser descartados quando ainda podem alimentar pessoas.

### Medos, Preocupações e Frustrações

Francisco tem medo de perder dinheiro com alimentos não vendidos, descartar produtos ainda bons para consumo e prejudicar a imagem da padaria caso um cliente receba um produto com qualidade abaixo do esperado.

Ele se frustra quando precisa jogar fora pães, salgados e refeições prontas porque não encontrou uma forma rápida de vender com desconto ou doar antes do fechamento.

### Contexto de Uso

Na rotina de trabalho, Francisco usa aplicativos móveis e sistemas web para acompanhar pedidos, responder clientes por mensagens, verificar pagamentos por Pix ou cartão, consultar redes sociais da padaria, controlar parte do estoque e divulgar promoções.

Ele costuma usar o celular Android durante o expediente, mas prefere o computador desktop quando precisa revisar vendas, organizar informações ou cadastrar muitos produtos de uma vez.

### Preferências de Tecnologia

Francisco gosta de aplicativos com menus simples, notificações claras, botões visíveis e confirmação rápida de pedidos. Ele valoriza telas que mostram preço, quantidade disponível, horário de retirada e status do pedido de forma direta.

Ele não gosta de aplicativos com muitas etapas, termos técnicos difíceis, telas carregadas de informação, cadastros longos ou mensagens pouco claras sobre a confirmação de uma ação.

## Problemas Identificados

- Dificuldade para prever a quantidade ideal de produção diária.
- Sobras frequentes em dias de chuva, feriados ou queda inesperada de movimento.
- Pouco tempo para vender excedentes antes do fechamento.
- Dificuldade para encontrar consumidores interessados no fim do expediente.
- Falta de um fluxo rápido para acionar ONGs locais quando há alimentos adequados para doação.
- Necessidade de controlar preço, quantidade, validade, conservação e retirada sem tornar a rotina mais complexa.

## Solução Proposta

O EcoPrato permite que Francisco cadastre excedentes com foto, quantidade, preço com desconto, horário limite de retirada e informações de conservação. A plataforma também oferece reserva simples para consumidores, controle de disponibilidade, acompanhamento de pedidos, registro de vendas e fluxo separado para doações a ONGs.

## Épicos

### Gestão de Excedentes

Permitir que o estabelecimento publique rapidamente alimentos excedentes do dia, informando foto, quantidade, preço, horário de retirada e dados de conservação.

### Reservas e Retiradas

Permitir que consumidores reservem excedentes disponíveis e que Francisco acompanhe o status dos pedidos até a retirada.

### Controle Operacional

Permitir edição de quantidade, alteração de preço, marcação de produtos como vendidos e atualização de disponibilidade.

### Doações para ONGs

Disponibilizar um fluxo para registrar doações, confirmar aceite, horário de coleta e manter histórico das doações realizadas.

### Histórico e Acompanhamento

Permitir consulta organizada de vendas e doações para apoiar o controle diário do estabelecimento.

## Histórias de Usuário

- Como Francisco, quero cadastrar excedentes com foto para divulgar visualmente os produtos disponíveis.
- Como Francisco, quero informar quantidade, preço com desconto e horário limite de retirada para evitar dúvidas dos consumidores.
- Como Francisco, quero registrar dados de conservação para garantir clareza sobre a qualidade e validade dos alimentos.
- Como Francisco, quero publicar excedentes rapidamente para vender antes do fechamento da padaria.
- Como consumidor, quero reservar excedentes disponíveis de forma simples para garantir minha retirada.
- Como Francisco, quero receber uma confirmação clara das reservas para evitar erros no atendimento.
- Como Francisco, quero editar quantidades e preços para manter as informações atualizadas durante o expediente.
- Como Francisco, quero acompanhar pedidos por status para saber o que está reservado, retirado, cancelado ou expirado.
- Como Francisco, quero registrar doações para ONGs para evitar desperdício quando a venda não for possível.
- Como Francisco, quero consultar histórico de vendas e doações para organizar melhor a rotina da padaria.

## Requisitos Implementados

| ID | Requisito | Tipo | Prioridade |
| --- | --- | --- | --- |
| FR1 | O sistema deve permitir que o estabelecimento cadastre excedentes alimentares informando foto do produto. | Must | High |
| FR2 | O sistema deve permitir que o estabelecimento cadastre a quantidade disponível de cada excedente alimentar. | Must | High |
| FR3 | O sistema deve permitir que o estabelecimento cadastre o preço com desconto de cada excedente alimentar. | Must | High |
| FR4 | O sistema deve permitir que o estabelecimento cadastre o horário limite de retirada do excedente alimentar. | Must | High |
| FR5 | O sistema deve permitir que o estabelecimento informe dados de conservação do alimento cadastrado, como condição de armazenamento e validade de consumo. | Must | High |
| FR6 | O sistema deve permitir que Francisco publique excedentes do dia rapidamente para venda com desconto. | Must | High |
| FR12 | O sistema deve enviar alertas sobre excedentes disponíveis para consumidores próximos ao estabelecimento. | Must | High |
| FR13 | O sistema deve permitir que o estabelecimento destaque combos de produtos excedentes. | Should | Medium |
| FR14 | O sistema deve permitir que consumidores façam reserva simples de excedentes disponíveis. | Must | High |
| FR15 | O sistema deve exibir uma confirmação clara quando uma reserva for concluída. | Must | High |
| FR16 | O sistema deve atualizar a disponibilidade de produtos em tempo real quando houver reserva, venda, doação ou remoção de item. | Must | High |
| FR17 | O sistema deve permitir que Francisco edite a quantidade disponível de um produto já cadastrado. | Must | High |
| FR18 | O sistema deve permitir que Francisco altere o preço de um produto já cadastrado. | Should | Medium |
| FR19 | O sistema deve permitir que Francisco marque rapidamente produtos como vendidos. | Must | High |
| FR20 | O sistema deve permitir que Francisco acompanhe o status de cada pedido, incluindo reservado, aguardando retirada, retirado, cancelado ou expirado. | Must | High |
| FR21 | O sistema deve exibir preço, quantidade disponível, horário de retirada e status do pedido diretamente na tela de gestão do estabelecimento. | Must | High |
| FR22 | O sistema deve permitir que Francisco confirme pedidos de forma rápida a partir da tela de pedidos. | Must | High |
| FR23 | O sistema deve permitir que Francisco acompanhe retiradas de pedidos reservados. | Must | High |
| FR24 | O sistema deve permitir que Francisco consulte registros organizados de vendas realizadas. | Should | Medium |
| FR25 | O sistema deve permitir que Francisco consulte registros organizados de doações realizadas. | Should | Medium |

## Tecnologias Utilizadas

- Next.js com App Router
- TypeScript
- React
- CSS Modules
- ESLint
- npm

## Estrutura Principal

- `src/app/page.tsx`: interface principal da aplicação.
- `src/app/api/`: rotas de API do protótipo.
- `src/app/api/auth/`: cadastro e login.
- `src/app/api/excedentes/`: cadastro, listagem e atualização de excedentes.
- `src/app/api/reservas/`: reservas de produtos.
- `src/app/api/doacoes/`: registro de doações.
- `src/app/api/historico/`: histórico de vendas e doações.
- `data/ecoprato-db.json`: arquivo JSON usado como persistência local do protótipo.

## Como Executar o Projeto

### Pré-requisitos

- Node.js instalado.
- npm instalado.

### Instalação

Instale as dependências do projeto:

```bash
npm install
```

### Ambiente de Desenvolvimento

Execute o servidor de desenvolvimento:

```bash
npm run dev
```

Depois, acesse no navegador:

```text
http://localhost:3000
```

## Instruções de Uso

1. Acesse a aplicação em `http://localhost:3000` após iniciar o servidor.
2. Use a interface principal para gerenciar os excedentes do estabelecimento.
3. Cadastre produtos excedentes informando quantidade, preço com desconto, horário limite de retirada e conservação.
4. Acompanhe reservas, status de pedidos e disponibilidade dos produtos.
5. Atualize quantidades ou preços quando necessário.
6. Marque produtos como vendidos, retirados, cancelados ou expirados conforme o fluxo da operação.
7. Use o fluxo de doação para registrar alimentos destinados a ONGs locais.
8. Consulte o histórico para acompanhar vendas e doações realizadas.

## Observações

Este projeto utiliza persistência local em arquivo JSON para fins de protótipo. O arquivo `data/ecoprato-db.json` não representa um banco de dados de produção.
