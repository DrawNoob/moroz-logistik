# Moroz Logistik

Сайт [moroz-logistik.com](https://moroz-logistik.com): переїзди, прибирання й вивезення речей у Франкфурті.

Стек: [Astro](https://astro.build) (статична збірка) + TypeScript + Tailwind CSS v4. Для якості коду: ESLint і Prettier.

## Швидкий старт

```bash
npm install
npm run dev        # http://localhost:4321
```

| Команда           | Що робить                                       |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | локальний сервер з hot reload                   |
| `npm run build`   | перевірка типів і збірка в `dist/`              |
| `npm run preview` | локальний перегляд зібраного `dist/`            |
| `npm run lint`    | ESLint                                          |
| `npm run format`  | Prettier (також сортує Tailwind-класи)          |
| `npm run verify`  | lint + перевірка форматування + build (як у CI) |

Потрібен Node.js 22.23+ (див. `.nvmrc`).

## Деплой на GoDaddy (cPanel)

1. `npm run build`
2. Залити **вміст** папки `dist/` (разом із прихованим `.htaccess`) у `public_html/` через File Manager або FTP.
3. Готово: сервер не потрібен, це звичайні HTML, CSS і JS.

`.htaccess` вмикає HTTPS, перенаправляє `www` на домен без `www`, повертає 404-сторінку, кешує файли й робить 301-редиректи зі старих адрес (`/pages/umzuge.html` → `/umzuge/`).

## Структура

```
src/
  config/site.ts          ← телефон, e-mail, адреса, GA ID (редагувати тут)
  data/                   ← FAQ, відгуки, навігація
  content/services/*.md   ← сторінки послуг (1 файл = 1 сторінка /<ім'я-файлу>/)
  content.config.ts       ← схема для сторінок послуг
  pages/                  ← маршрути (index, [service], kontakt, impressum, datenschutz, 404)
  layouts/BaseLayout.astro← <head>, SEO, OG, JSON-LD, header/footer
  components/
    layout/               ← Header, Footer, FAQ, Cookie-банер, плаваюча кнопка
    home/                 ← секції головної сторінки
    forms/                ← форма заявки, попап, діалог «дякуємо»
    ui/                   ← дрібні спільні блоки
  lib/
    structured-data.ts    ← генерація schema.org
    submit-lead.ts        ← ВІДПРАВКА ФОРМ (поки заглушка)
  scripts/                ← клієнтський TS (форми, згода на cookies, анімація появи)
  styles/global.css       ← Tailwind і дизайн-токени (@theme)
  assets/images/          ← картинки (Astro оптимізує їх під час збірки)
public/                   ← копіюється як є (.htaccess, robots.txt, favicon)
```

### Додати нову послугу

Створити `src/content/services/<slug>.md` з frontmatter, як в інших файлах. Сторінка, посилання у футері, sitemap і schema.org з'являться самі.

### Форми

Обидві форми (покрокова на головній і попап «Schnellanfrage») перевіряють поля й викликають `submitLead()` у `src/lib/submit-lead.ts`. Зараз там заглушка: вона кидає помилку, і користувач бачить повідомлення «Senden fehlgeschlagen…». **Нову логіку відправки треба написати там.**

### Analytics

Google Analytics вантажиться **лише після згоди** в cookie-банері (вимога DSGVO). ID задається в `src/config/site.ts`. Якщо поставити порожній рядок, GA і банер вимкнуться.
