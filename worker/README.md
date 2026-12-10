# Форми сайту → e-mail (Cloudflare Worker + Resend)

```
Відвідувач заповнює форму на сайті
        │  POST (дані + фото)
        ▼
Cloudflare Worker  (worker/src/index.ts)
  • перевіряє, з якого сайту прийшов запит (ALLOWED_ORIGINS)
  • не більше 5 заявок за хвилину з однієї IP-адреси
  • ловить ботів (приховане поле honeypot)
  • перевіряє поля й фото (до 5 МБ, лише зображення)
        │
        ▼
Resend API  →  лист на MAIL_TO
           →  якщо вказано e-mail: лист «Дякуємо» клієнту (src/confirmation.ts)
```

Обидва сервіси безкоштовні: Cloudflare Workers дає 100 000 запитів на день, Resend — 100 листів на день і 3000 на місяць.

## Поточний стан (зроблено 2026-12-10)

- Воркер: <https://moroz-logistik-forms.moroz-logistik.workers.dev> (вписаний у `src/config/site.ts` → `formEndpoint`)
- Домен `moroz-logistik.com` підтверджено в Resend (регіон EU, Ireland). Записи DKIM/SPF додано в DNS GoDaddy через Auto configure.
- Відправник: `anfrage@moroz-logistik.com`, отримувач: `MorozLogistik@gmail.com` (`MAIL_TO` у `wrangler.jsonc`)
- Лист клієнту «Дякуємо»: контакти беруться з `src/config/site.ts`. Відповідь на нього йде на `site.email`. Щоб форму не використали для спаму, лист не повторює текст, який ввів відвідувач (крім імені, і лише якщо воно схоже на справжнє). Заявка з e-mail = 2 листи з ліміту Resend.
- Ключ Resend зберігається тільки як секрет у Cloudflare (`RESEND_API_KEY`)

## Як налаштувати з нуля (якщо колись знадобиться)

1. **Resend**: зареєструватися → **Domains → Add Domain** → `moroz-logistik.com`, регіон EU → **Auto configure** (увійти в GoDaddy й підтвердити). Дочекатися статусу **Verified**. Перемикач **Enable receiving** не вмикати.
2. **Resend → API keys → Create API key** (Sending access) → скопіювати кнопкою копіювання.
3. **Cloudflare**: зареєструватися на <https://dash.cloudflare.com/sign-up>.
4. У терміналі:
   ```bash
   npm run worker:install
   cd worker
   npx wrangler login                       # у браузері: Allow
   npx wrangler secret put RESEND_API_KEY   # вставити ключ (символи не видно), Enter
   npx wrangler deploy                      # перший раз попросить вибрати піддомен workers.dev
   ```
5. Адресу з виводу `deploy` вписати в `src/config/site.ts` → `formEndpoint`, потім `npm run build` і залити `dist/`.

Після першого деплою HTTPS-сертифікат для нового піддомену з'являється через 2–5 хвилин.

## Налаштування (`worker/wrangler.jsonc`)

| Змінна            | Що це                                   |
| ----------------- | --------------------------------------- |
| `MAIL_TO`         | куди приходять заявки                   |
| `MAIL_FROM`       | від кого лист                           |
| `ALLOWED_ORIGINS` | з яких сайтів дозволено надсилати форми |

Після зміни виконати `npm run worker:deploy`.

Тестовий лист, який не дійде клієнту:
`npx wrangler deploy --var MAIL_TO:delivered@resend.dev`, потім надіслати форму. Після тесту обов'язково виконати звичайний `npx wrangler deploy`, щоб повернути справжнього отримувача.

## Корисне

- `npm run worker:logs`: живі логи воркера (видно помилки відправки, наприклад «API key is invalid»).
- Resend → **Emails**: кожен надісланий лист, його статус і вміст.
- `npm run worker:dev`: локальний запуск на `http://localhost:8787`. Для нього потрібен файл `worker/.dev.vars` з рядком `RESEND_API_KEY=re_...`. Цей файл у `.gitignore`, комітити його не можна.
