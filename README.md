# order-queue

Sistema de pedidos assíncrono com API e worker em processos separados. A API recebe pedidos, persiste o status inicial no PostgreSQL e publica um job no Redis. O worker consome a fila BullMQ e atualiza o status do pedido até `DONE` ou `FAILED`.

## Stack

- NestJS
- BullMQ com Redis
- Prisma + PostgreSQL
- TypeScript
- Docker Compose

## Por que dois processos?

A API deve responder rápido e não ficar presa ao tempo de processamento do pedido. Por isso ela apenas valida a entrada, grava o pedido como `PENDING` e publica um job.

O worker tem outra responsabilidade: consumir jobs da fila, executar o processamento e atualizar o status. Essa separação permite escalar API e worker de forma independente, aplicar retry/backoff sem bloquear requisições HTTP e deixar o fluxo mais resiliente a falhas temporárias.

## Arquitetura

O módulo de pedidos segue uma organização próxima de DDD/Clean Architecture:

- `domain`: entidade `Order`, status e value objects.
- `application`: casos de uso e portas (`OrderRepository`, `OrderQueue`).
- `infrastructure`: adapters concretos de Prisma e BullMQ.
- `presentation`: controller HTTP e DTOs.

As regras de negócio dependem de interfaces. Prisma, BullMQ e Nest ficam nas bordas.

## Rodando localmente

Copie o arquivo de exemplo de ambiente:

```powershell
Copy-Item .env.example .env
```

Com o **Docker Desktop** em execução, suba Redis e PostgreSQL:

```bash
docker compose up -d
```

Credenciais locais (portfolio): usuário `postgres`, senha `pass`, banco `orderqueue`. O Postgres do Compose expõe a porta **`5433` no host** para não bater com um PostgreSQL local em `5432` (causa típica do erro Prisma `P1000` no Windows).

Gere o Prisma Client e aplique a migration:

```bash
npm run prisma:generate
npm run prisma:migrate
```

Inicie a API:

```bash
npm run start:dev
```

Em outro terminal, inicie o worker:

```bash
npm run start:worker
```

## Criando um pedido

```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "Guilherme",
    "product": "Teclado Mecanico",
    "quantity": 2,
    "total": 459.90
  }'
```

Resposta:

```json
{
  "id": "uuid-aqui",
  "customerName": "Guilherme",
  "product": "Teclado Mecanico",
  "quantity": 2,
  "total": "459.90",
  "status": "PENDING",
  "createdAt": "2026-01-15T10:00:00.000Z",
  "updatedAt": "2026-01-15T10:00:00.000Z"
}
```

## Consultando o status

```bash
curl http://localhost:3000/orders/uuid-aqui
```

O status evolui conforme o worker processa:

```text
PENDING -> PROCESSING -> DONE | FAILED
```

## Resiliência demonstrada

O job usa retry automático com backoff exponencial:

```ts
attempts: 3,
backoff: { type: 'exponential', delay: 2000 }
```

O worker também simula falhas aleatórias para demonstrar retry real:

```ts
if (Math.random() < 0.4) {
  throw new Error('Simulated processing failure.');
}
```

Quando todas as tentativas falham, o pedido é marcado como `FAILED`.

## Evidência para portfólio (capturas locais)

Checklist do ambiente (Docker + API + worker + chamadas HTTP):

- `docker compose up -d`
- API com `npm run start:dev`
- Worker com `npm run start:worker`
- `Invoke-RestMethod` ou `curl.exe` no `POST /orders` e `GET /orders/:id`

### Inicialização da API

![Nest em modo watch após compilação](docs/inicializacao_nest.png)

### Worker aguardando jobs

![Worker em execução aguardando jobs na fila](docs/worker_esperando.png)

### Fluxo HTTP: `PENDING` → `DONE`

`POST` cria o pedido; `GET` no mesmo `id` mostra processamento concluído.

![Pedido criado e depois consultado com status DONE](docs/cenario_sucess.png)

### Fluxo com falha simulada e retries

Em outro pedido, após esgotar as tentativas o status pode ficar `FAILED` (comportamento esperado da demo).

![Pedido que evolui para FAILED após falhas simuladas](docs/cenario_failed.png)

### Logs do worker (sucesso e falha)

![Logs do worker com job completado e job com falha simulada](docs/logs_worker.png)
