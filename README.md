# Dnyanyoga EdTech website

Rebuild of https://dnyanyoga.com following the new design.

| Layer    | Tech                                              |
|----------|---------------------------------------------------|
| Frontend | React 19, Vite, Tailwind CSS 4, React Router      |
| Backend  | Java 17+, Spring Boot 4, Spring Data JPA, REST    |
| Database | MySQL 8                                           |

```
backend/    Spring Boot API   (http://localhost:8080)
frontend/   React app         (http://localhost:5173, proxies /api to the backend)
```

## Run it

**1. Database** – MySQL must be running. The database `dnyanyoga_edtech` is created automatically.

**2. Backend**

```powershell
cd backend
$env:DB_USER = "root"
$env:DB_PASSWORD = "your-mysql-password"
.\mvnw.cmd spring-boot:run
```

On first start the tables are created and filled with the initial content (`DataSeeder`).
All settings can be overridden with environment variables, see `application.properties`
(`DB_URL`, `DB_USER`, `DB_PASSWORD`, `CORS_ORIGINS`, `ADMIN_KEY`, `SEED_ENABLED`, `DDL_AUTO`).

**3. Frontend**

```powershell
cd frontend
npm install
npm run dev
```

## API

| Method | Path                       | Purpose                                         |
|--------|----------------------------|-------------------------------------------------|
| GET    | `/api/courses`             | list, filters `?category=SAP&featured=true`     |
| GET    | `/api/courses/{slug}`      | course detail with overview, highlights, syllabus |
| GET    | `/api/trainers`            | trainers                                        |
| GET    | `/api/testimonials`        | placed student stories                          |
| GET    | `/api/campuses`            | campuses                                        |
| GET    | `/api/stats`               | headline numbers                                |
| POST   | `/api/enquiries`           | save a lead (all forms and the brochure modal)  |
| GET    | `/api/admin/enquiries`     | list leads, needs `X-Admin-Key: <ADMIN_KEY>`    |

## Where content comes from

Real content taken from the client's site: contact details, both campus addresses, the SAP Basis
curriculum, highlights, learning path, "why choose us", the fresher project / experience certificate
block, the logo and the 24 placement posters.

**Placeholders from the design that the client must confirm** (search for `TODO(client)` and see `DataSeeder`):

- Trainers (names, roles, experience) and the "Rohit Sharma" testimonial
- Stats: 500+ companies, ₹52 LPA, 25,000+ trained, 5,000+ Google reviews
- Next batch dates, and duration/batch type of every course except SAP Basis (6 months)
- Hero photo: put a transparent PNG at `frontend/public/images/hero.png` (an icon is shown until then)
- Social media links: fill `SOCIALS` in `frontend/src/content.js`
- The design's Blogs menu item and the Privacy / Terms / Refund links are not built; the live site has none of them

## Next steps

- Admin panel with Spring Security to manage courses, leads and testimonials
- Flyway migrations instead of `ddl-auto=update` before production
- Email/WhatsApp notification when an enquiry arrives
- 301 redirects from the old WordPress URLs (`Course.legacyUrl` holds them)
