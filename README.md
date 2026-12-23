# Prime Hairs

![Status](https://img.shields.io/badge/Status-Em%20desenvolvimento-yellow)
![Backend](https://img.shields.io/badge/Backend-0.1.0-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-FF6C37?logo=postman&logoColor=white)

## Sobre o projeto

O Prime Hairs é uma aplicação web em desenvolvimento para o segmento de beleza e barbearia. Reúne interfaces para clientes e para a administração de serviços, agendamentos e produtos.

O repositório organiza o front-end, o back-end e as coleções do Postman. O front-end possui fluxos interativos com dados demonstrativos. O back-end disponibiliza uma API HTTP inicial. A integração entre as duas partes e a persistência em banco de dados ainda estão pendentes.

## Tecnologias

| Área | Tecnologias |
| --- | --- |
| Front-end | HTML5, CSS3, JavaScript, ES Modules, Swiper.js |
| Back-end | Node.js, Express 5, JavaScript ES Modules |
| Testes | Postman, executor de testes nativo do Node.js configurado |
| Ferramentas | Git, GitHub, Visual Studio Code, NPM |

## Estrutura do projeto

```text
prime-hairs/
├── frontend/
│   ├── assets/
│   │   ├── css/
│   │   │   ├── core/
│   │   │   ├── components/
│   │   │   ├── layouts/
│   │   │   ├── pages/
│   │   │   ├── responsive/
│   │   │   ├── utilities/
│   │   │   ├── style.css
│   │   │   └── swiper-bundle.min.css
│   │   ├── img/
│   │   └── js/
│   │       ├── components/
│   │       ├── pages/
│   │       ├── main.js
│   │       └── swiper-bundle.min.js
│   ├── index.html
│   ├── register.html
│   ├── sign-in-up-info.html
│   ├── cuts.html
│   ├── services.html
│   ├── produts.html
│   ├── user-page.html
│   ├── history.html
│   ├── feedback.html
│   ├── cashback.html
│   └── config.html
├── backend/
│   ├── src/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
├── postman/
│   ├── .postman/
│   └── postman/
│       ├── collections/
│       └── globals/
├── .gitignore
└── README.md
```

## Front-end

### Interface pública

- Página inicial com apresentação, serviços, estilos, experiência e contato.
- Layout responsivo com abordagem mobile first.
- Navegação, menu responsivo e indicação do link ativo durante a rolagem.
- Temas claro e escuro com preferência salva no navegador.
- Carrosséis com Swiper.js, preloader e botão de retorno ao topo.
- Modal de login e interface de recuperação de senha.
- Telas de acesso, cadastro e complementação de perfil.
- Formatação de CPF, telefone e CEP no formulário de perfil, com validação de CPF e limite para a data de nascimento.

### Administração e operações

As telas abaixo possuem interações locais e dados demonstrativos. Os registros não são enviados à API e as alterações em memória podem ser perdidas ao recarregar a página.

| Tela | Recursos |
| --- | --- |
| Cortes | Formulário de cadastro, duração, preço sugerido, prévia de imagens e listagem demonstrativa. |
| Agendamentos e serviços | Seleção de horário e profissional, consulta de disponibilidade demonstrativa e acompanhamento de atendimentos. |
| Operações de atendimento | Fluxos demonstrativos de presença, início, finalização, baixa e avaliação. |
| Produtos | Formulário com identificação, informações comerciais, estoque, dados fiscais e informações do produto. |
| Estoque | Ajustes demonstrativos de entrada e saída, saldo e histórico de movimentações. |

As páginas de histórico, feedback, cashback e configurações estão presentes na estrutura e ainda podem exigir implementação. A presença de uma página não indica que seu fluxo esteja integrado.

### Organização do JavaScript

O arquivo `assets/js/main.js` inicializa os módulos quando o DOM está disponível. Os módulos de interface ficam em `components/` e os fluxos específicos de páginas em `pages/`.

O CSS está dividido em estilos básicos, temas, componentes, layouts, páginas, utilitários e pontos de quebra responsivos. O arquivo `style.css` reúne os estilos.

## Back-end

O servidor utiliza Express e módulos ES. O arquivo `src/app.js` configura a aplicação e as rotas. O arquivo `src/server.js` inicia o servidor na porta configurada.

### Recursos disponíveis

- Leitura de variáveis de ambiente pelo Node.js com `--env-file`.
- Leitura de corpos JSON com `express.json()`.
- Rotas HTTP com respostas JSON.
- Modo de desenvolvimento com reinicialização por `--watch`.
- Script de testes com `node --test`.
- Coleção Postman com validações de respostas.

### Endpoints

| Método | Rota | Resposta |
| --- | --- | --- |
| GET | `/` | Informações e status da API, HTTP 200. |
| POST | `/test` | Retorna o corpo recebido na propriedade `received`, HTTP 200 para uma requisição válida. |

Exemplo de resposta de `GET /`

```json
{
  "name": "Prime Hairs API",
  "version": "0.1.0",
  "status": "online",
  "message": "API is running successfully."
}
```

Exemplo de requisição a `POST /test`, com `Content-Type: application/json`

```json
{
  "name": "Wilhan",
  "project": "Prime Hairs"
}
```

Resposta esperada

```json
{
  "received": {
    "name": "Wilhan",
    "project": "Prime Hairs"
  }
}
```

## Como executar

### Pré-requisitos

- Node.js 26.x, conforme a configuração de `backend/package.json`.
- NPM.
- Git, para clonar e versionar o projeto.
- Um servidor HTTP local para servir o front-end, como a extensão Live Server do VS Code.

### 1. Preparar o back-end

Na raiz do projeto, execute

```bash
cd backend
npm ci
```

Crie o arquivo `.env` dentro de `backend/` usando `.env.example` como referência.

```env
PORT=3000
NODE_ENV=development
```

`PORT` define a porta do servidor. `NODE_ENV` identifica o ambiente e fica disponível para uso pela aplicação.

### 2. Iniciar a API

```bash
npm run dev
```

Acesse `http://localhost:3000/` se estiver usando a porta padrão.

| Comando | Finalidade |
| --- | --- |
| `npm start` | Inicia o servidor com as variáveis do arquivo `.env`. |
| `npm run dev` | Inicia o servidor com `--watch` e lê o arquivo `.env`. |
| `npm test` | Executa o executor de testes do Node.js. |

### 3. Abrir o front-end

Abra o repositório no VS Code e sirva `frontend/index.html` com o Live Server. Use o endereço exibido pela extensão. Os módulos JavaScript precisam ser servidos por HTTP.

## Testes com Postman

A coleção `Prime Hairs API`, na pasta `postman/`, contém as requisições de status e de teste JSON.

1. Inicie o servidor.
2. Configure a variável `base_url` no Postman com `http://localhost:3000`, ajustando a porta se necessário.
3. Execute **API Status** para verificar o status HTTP e os campos da resposta.
4. Execute **POST Teste JSON** para verificar o status HTTP e o nome retornado em `received`.

Os testes da coleção são executados no Postman. O comando `npm test` usa o executor nativo do Node.js e não executa a coleção.

## Banco de dados

O MySQL foi escolhido para a futura persistência. A conexão ainda não está implementada no back-end. Os dados demonstrativos do front-end não são armazenados no MySQL.

## Boas práticas

O projeto busca aplicar separação de responsabilidades, modularização, HTML semântico, responsividade e os princípios DRY, KISS e YAGNI conforme a necessidade.

O `.gitignore` está na raiz e exclui dependências instaladas, arquivos locais de ambiente, credenciais com extensões configuradas, logs, cobertura, saídas de build e arquivos temporários. O arquivo `.env.example` pode ser versionado.

## Controle de versão

O Git é utilizado na raiz do repositório. Os commits seguem Conventional Commits, com mensagens em inglês.

```text
<type>(<scope>): <description>
```

| Tipo | Uso |
| --- | --- |
| `feat` | Nova funcionalidade. |
| `fix` | Correção de erro. |
| `refactor` | Reorganização de código sem alterar o comportamento esperado. |
| `docs` | Documentação. |
| `chore` | Configuração e manutenção. |
| `test` | Testes. |
| `style` | Formatação. |
| `perf` | Desempenho. |
| `build` | Processo de build ou dependências. |

Exemplo

```text
docs: update project README
```

## Estado do desenvolvimento

- [x] Interface pública e componentes responsivos.
- [x] Telas e fluxos demonstrativos de administração, cortes, agendamentos, produtos e estoque.
- [x] Estrutura inicial da API Express.
- [x] Configuração de ambiente e scripts de execução.
- [x] Rotas de status e teste JSON com validações no Postman.
- [ ] Modularizar rotas da API conforme o crescimento.
- [ ] Integrar MySQL e implementar persistência.
- [ ] Implementar autenticação e autorização no servidor.
- [ ] Integrar formulários e operações do front-end à API.
- [ ] Ampliar a cobertura de testes automatizados.

## Autor

Wilhan Mac'Arthur.
