# My ToDo App (Frontend + Python Backend)

Двопапковий проєкт: **frontend** (список справ) + **backend** (Flask API).
Фронтенд працює **разом** із сервером, бо всі задачі зберігаються/читаються через HTTP API.

## Структура
```
my-todo-app/
├─ frontend/
│  ├─ index.html
│  ├─ app.js
│  ├─ style.css
│  ├─ style.css.map
│  └─ main.scss
└─ backend/
   ├─ server.py
   ├─ requirements.txt
   └─ tasks.json
```

> У CSS/HTML використовуються іконки `To-Do-Img/images/{icon.png, checked.png, unchecked.png}`.
Створи ці файли у `frontend/To-Do-Img/images/` або зміни шляхи у CSS/HTML.

---

## Як запустити локально

### 1) Backend (Python 3.10+)
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python server.py
```
Сервер стартує на `http://localhost:5000`.

### 2) Frontend
Відкрий файл `frontend/index.html` у браузері **після** старту backend.
Або скористайся простим локальним сервером (щоб уникнути CORS/шляхів):
```bash
# один з варіантів
cd frontend
python -m http.server 8080
# тепер відкрий http://localhost:8080
```

---

## API (коротко)

- `GET /tasks` — отримати список задач
- `POST /tasks` — додати задачу (JSON: { "text": "...", "completed": false })
- `PATCH /tasks/<id>` — оновити полі(я) задачі (наприклад completed)
- `DELETE /tasks/<id>` — видалити задачу

Фронтенд очікує бекенд на `http://localhost:5000` (див. `frontend/app.js`).

---

## Безпека/дрібниці
- **Не коміть** реальні секрети `.env` (тут не використовується, але на майбутнє).
- Великі дані не додавайте в repo. `tasks.json` — маленький приклад.

---

## Деплой (ідея надалі)
- Змінити `API_URL` у `frontend/app.js` на адресу прод-сервера.
- Розгорнути backend на Render/Fly/railway, а фронт — на GitHub Pages/Vercel/Netlify
  (або обидва в одному контейнері через Docker).
