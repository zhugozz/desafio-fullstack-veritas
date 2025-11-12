# Mini Kanban App — Desafio Fullstack (React + Go)

Um pequeno sistema Kanban desenvolvido para o desafio técnico, com frontend em React e backend em Go (Gin).
O projeto permite criar, editar, mover e excluir tarefas entre três colunas fixas:
A Fazer, Em Progresso e Concluídas.

## Estrutura do Projeto
```bash
kanban/
├── backend/
│   ├── cmd/
│   │   └── server/
│   │       └── main.go
│   ├── internal/
│   │   ├── config/
│   │   │   └── config.go
│   │   ├── handlers/
│   │   │   └── task_handler.go
│   │   ├── models/
│   │   │   └── task.go
│   │   └── routes/
│   │       └── routes.go
│   ├── go.mod
│   ├── go.sum
│   └── .env
├── frontend/
│   ├── package.json
│   ├── src/
│   └── public/
├── docs/
│   ├── user-flow.png
│   └── data-flow.png
└── README.md
```

### Instruções Para Execução

Pré-requisitos: Go instalado (>=1.20)

Rodar no terminal:
```bash
cd backend
go mod tidy
go run ./cmd/server
```

O servidor iniciará em:
```bash
http://localhost:8080
```

As variavéis de Ambiente são definidas em backend/.env
```bash
PORT=8080
FRONTEND_URL=http://localhost:3000
```
### Frontend (React)

Pré-requisitos: Node.js (>=18) e npm

Rodar no treminal:
```bash
cd frontend
npm install
npm start
```

### Decisões Técnicas

## Frontend

- React (Create React App): simplicidade e produtividade na prototipação.
- Radix UI e Lucide Icons: componentes acessíveis e visuais modernos.
- Axios: para comunicação com a API REST.
- State local (useState/useEffect): controle leve sem dependência de Redux.


### Backend

- Go + Gin Framework: leve, rápido e fácil de manter.
- Armazenamento em memória: suficiente para o escopo do desafio (sem banco de dados).
- CORS dinâmico via variável de ambiente: facilita deploys sem alterar o código.

## Limitações Conhecidas

- Os dados não são persistidos após reiniciar o servidor (armazenados apenas em memória).
- Falta paginação ou autenticação de usuário.
- Interface ainda não otimizada para mobile.
- A LGPD em derterminadas situações exige que sejam armazenados dados por determinados prazos.
por essa razão não é recomendavel deletar dados sem seguir protocolo.
- ID da tarefa incrementado pelo servidor.
- Criptografia dos dados.
- Tasks não associadas a um usuário.

### Melhorias Futuras

- Implementar login e usuários diferentes.
- Criar testes unitários e de integração.
- Adicionar banco de dados (SQLite ou PostgreSQL).
- Adicionar status deleted a interface da task e adicionar um sistema cronjob para deletar os dados
de acordo com prazos legais.
- Adicionar criptografia.
- Adicionar modelagem de dados criando entidades para lidar com relacionamentos usuário e task, necessario
esclarecer se a relação de usuário e task são de um-para-muitos ou muitos-para-muitos.
- Adicionar Goroutine para paralelizar requisições.


### Documentação Visual

📁 /docs/user-flow.png — Fluxo de uso do sistema
![User flow](/docs/user-flow.jpg)

📁 /docs/data-flow.png — Fluxo de dados entre frontend e backend

![Data flow](/docs/data-flow.png)

### Autor

Hugo Leonardo da Silva Santana


