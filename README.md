# 🚀 Automatizando Workflows com AWS Step Functions

## 📘 Descrição
Este projeto foi desenvolvido como parte do bootcamp AWS da DIO. O objetivo é consolidar os conhecimentos sobre workflows automatizados utilizando o serviço AWS Step Functions, integrando diferentes serviços da AWS como Lambda, S3 e DynamoDB.

## 🎯 Objetivos
- Aplicar os conceitos aprendidos sobre Step Functions em um ambiente prático.
- Documentar o processo técnico de forma clara e estruturada.
- Utilizar o GitHub como ferramenta de compartilhamento de conhecimento.

## 🛠 Tecnologias Utilizadas
- AWS Step Functions
- AWS Lambda
- Amazon S3
- Amazon DynamoDB
- Amazon CloudWatch
- AWS IAM

## 🧩 Estrutura do Workflow
O workflow automatizado foi construído com os seguintes passos:

1. **Upload de arquivo no S3**: O usuário envia um arquivo para um bucket S3.
2. **Disparo da Step Function**: A Step Function é acionada automaticamente.
3. **Execução de Lambda**: Uma função Lambda processa os dados do arquivo.
4. **Gravação no DynamoDB**: Os dados processados são armazenados em uma tabela DynamoDB.
5. **Finalização**: O workflow é concluído e registrado no CloudWatch.

## 📸 Imagens
 Esta disponíveis na pasta `/images`, incluindo:
- Diagrama da Step Function

## 📂 Arquivos
- `state-machine-definition.json`: Definição da máquina de estados.
- `lambda-function.js`: Código da função Lambda utilizada.
- `policy-iam.json`: Política de permissões para os serviços envolvidos.

## 🧠 Aprendizados
- Como criar e configurar uma Step Function no console da AWS.
- Como integrar serviços AWS em um fluxo automatizado.
- Como monitorar e depurar execuções usando o CloudWatch.
- Boas práticas de documentação técnica e uso do GitHub.

