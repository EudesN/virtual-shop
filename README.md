# Clothes Store

Developing an online store with Spring, React and PostgreSQL

Loja virtual de moda: backend em Spring Boot + PostgreSQL e frontend em React + Tailwind.

## Frontend

```bash
cd frontend/client
npm install
npm run dev
```

Sem configuração, a loja roda em **modo demonstração**: catálogo de exemplo e dados (carrinho, contas, pedidos) salvos no navegador.
Para usar o backend, copie o arquivo de exemplo e ajuste os valores:

```bash
cp frontend/client/.env.example frontend/client/.env
```

`VITE_API_URL` liga o catálogo à API; `VITE_API_AUTH=true` passa o login para JWT (`POST /api/auth/login` + `GET /api/me`) quando o backend tiver esses endpoints. Toda chamada HTTP passa por `src/services/http.js`.

Contas de demonstração: `cliente@clothes.com` / `cliente123` e `admin@clothes.com` / `admin123`.
Cupons: `BEMVINDO10`, `DESC30`, `VIP20`, `FRETEGRATIS`. Cartão de teste: `4111 1111 1111 1111`.

## Backend

Variáveis de ambiente: `DB_PASSWORD`, `MAIL_USERNAME`, `MAIL_PASSWORD`.

```bash
cd backend
./mvnw spring-boot:run
```

## Capturas de tela

<img width="1920" height="961" alt="Image" src="https://github.com/user-attachments/assets/e8efba94-73ad-4bec-8ca3-6b047df928b1" />
<img width="1920" height="923" alt="Image" src="https://github.com/user-attachments/assets/06203dd2-8416-4f93-b8a9-d0e58fc0721b" />
<img width="1920" height="925" alt="Image" src="https://github.com/user-attachments/assets/aaaf493b-1199-48df-a961-4df51d975966" />
<img width="1920" height="925" alt="Image" src="https://github.com/user-attachments/assets/102591f3-4049-4107-acdb-275d486fd1cd" />
<img width="1920" height="928" alt="Image" src="https://github.com/user-attachments/assets/379faacb-5b0f-48d9-a849-e8a90c868dbe" />
