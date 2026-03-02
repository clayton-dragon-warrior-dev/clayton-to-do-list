# Clayton To-Do List

Aplicação de lista de tarefas com backend Laravel (API) e frontend React (Vite).

## Pré-requisitos

- Docker e Docker Compose

## Como rodar a aplicação

1. Na raiz do projeto, suba os containers:

   ```bash
   docker compose up -d
   ```

2. Entre no container do PHP e configure o ambiente:

   ```bash
   docker compose exec -it php bash
   cp .env.example .env
   php artisan key:generate
   exit
   ```

3. Ajuste o `.env` para o banco usado no Docker (o compose já define `DB_HOST=postgres`):

   ```env
   DB_CONNECTION=pgsql
   DB_HOST=postgres
   DB_PORT=5432
   DB_DATABASE=simple
   DB_USERNAME=default
   DB_PASSWORD=secret
   ```

4. Rode as migrações e popule o banco (veja seção abaixo).

5. No host, instale as dependências do frontend e rode o Vite:

   ```bash
   npm install
   npm run dev
   ```

6. Acesse:

   - **API/Backend:** http://localhost:8000  
   - **Frontend (todos):** http://localhost:8000/todos  

O backend roda dentro do container na porta 8000.

## Como popular o banco de dados

O seed padrão cria um usuário de teste para login:

- **E-mail:** `test@example.com`  
- **Senha:** `password`  

Para rodar apenas o seeder (após as migrações):

```bash
docker compose exec php php artisan db:seed
```

Para recriar o banco do zero (apaga dados e roda migrações + seed):

```bash
docker compose exec php php artisan migrate:fresh --seed
```
