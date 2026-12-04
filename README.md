# Frontend Mobile — Gerenciador de Comidas (React Native / Expo)

Aplicativo mobile desenvolvido em **React Native** com **Expo** que consome uma API REST hospedada no Render para realizar o gerenciamento completo de comidas (CRUD: cadastrar, listar, buscar por nome, editar e excluir).

## Links do Projeto
- **API em produção (Backend no Render):** `https://backend-fullstack-9rfx.onrender.com/comidas`
- **Repositório do Backend:** `https://github.com/ibsongomes/backend-fullstack`

## Funcionalidades
- **Listagem de comidas (`GET /comidas`):** exibe todas as comidas cadastradas com nome, descrição, preço e ID, além de permitir puxar a lista para baixo para atualizar (`pull-to-refresh`).
- **Busca por nome:** filtra localmente as comidas cadastradas pelo nome digitado.
- **Cadastro (`POST /comidas`):** permite cadastrar uma nova comida informando nome, descrição e preço (opcional).
- **Edição (`PUT /comidas/:id`):** preenche o formulário com os dados do item selecionado para atualização.
- **Exclusão (`DELETE /comidas/:id`):** remove o registro do banco de dados após confirmação nativa.

## Tecnologias Utilizadas
- React Native
- Expo
- JavaScript (ES6+)
- Fetch API

## Estrutura do Projeto
```text
├── App.js        # Lógica principal, integração com a API e componentes de interface
├── styles.js     # Folha de estilos separada (StyleSheet)
├── app.json      # Configurações do Expo
├── package.json  # Dependências e scripts do projeto
└── README.md     # Documentação do projeto

```

## Pré-requisitos

* [Node.js](https://nodejs.org/) instalado na máquina
* Aplicativo **Expo Go** instalado no celular (Android ou iOS) ou um emulador Android/iOS configurado

## Como rodar o projeto localmente

1. **Clone o repositório:**
```bash
git clone [https://github.com/ibsongomes/](https://github.com/ibsongomes/)<NOME-DO-SEU-REPOSITORIO-FRONTEND>.git
cd <NOME-DO-SEU-REPOSITORIO-FRONTEND>

```


2. **Instale as dependências:**
```bash
npm install

```


3. **Inicie o servidor de desenvolvimento do Expo:**
```bash
npx expo start

```


*(Caso esteja em uma rede Wi-Fi com bloqueio de firewall, utilize `npx expo start --tunnel ngrok`)*
4. **Abra o aplicativo:**
* **No celular:** abra o aplicativo **Expo Go** e escaneie o QR Code exibido no terminal.
* **No emulador Android:** pressione a tecla `a` no terminal.



> **Observação:** Como o backend está hospedado no plano gratuito do Render, a primeira requisição pode levar cerca de 30 a 50 segundos caso o servidor esteja em modo de suspensão. Basta aguardar ou puxar a lista para baixo para atualizar.
