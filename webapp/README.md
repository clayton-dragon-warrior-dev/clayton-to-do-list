# Webapp — Frontend (Clean Architecture)

Frontend da to-do list em React, seguindo Clean Architecture. O build é feito pelo Vite na **raiz do projeto** (não dentro de `webapp/`).

## Estrutura de pastas

```
webapp/src/
├── domain/                 # Camada de domínio
│   └── entities/
│       └── Todo.js         # Entidade/contrato Todo
│
├── application/            # Casos de uso (regras de aplicação)
│   └── useCases/
│       └── todos/
│           └── useTodosUseCase.js
│
├── infrastructure/         # Adaptadores externos (HTTP, storage)
│   ├── http/
│   │   └── apiClient.js    # Cliente HTTP (axios)
│   └── repositories/
│       └── todoRepository.js  # Acesso à API de todos
│
├── presentation/           # UI (componentes e páginas)
│   ├── components/         # Componentes reutilizáveis
│   ├── App.jsx             # App principal
│   └── (pages/ opcional)
│
└── main.jsx               # Entry point (monta React no #root)
```

## Fluxo de dependência

- **presentation** → application (usa use cases/hooks)
- **application** → infrastructure (usa repositórios)
- **domain** não depende de nenhuma camada (entidades puras)

## Como rodar a aplicação e popular o banco

O frontend é servido junto com o backend Laravel. Na **raiz do projeto**:

1. **Rodar a aplicação:** ver o README principal (Docker ou `php artisan serve` + `npm run dev`).
2. **Popular o banco:** `php artisan db:seed` (ou `php artisan migrate:fresh --seed`). Ver README na raiz.

O entry point do Vite é `webapp/src/main.jsx` (configurado em `vite.config.js` na raiz).
