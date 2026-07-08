# Dushyant Vishwakarma — Portfolio

Premium, server-side rendered portfolio built with **Node.js**, **Express.js**, and **EJS** (no React / Next.js). Dark glassmorphism UI with DevOps-forward animations.

## Stack

| Layer | Technology |
|-------|------------|
| Runtime | Node.js 20+ LTS |
| Server | Express.js |
| Views | EJS + express-ejs-layouts (SSR) |
| Styles | Bootstrap 5.3 · CSS3 · Google Fonts |
| Icons | Font Awesome 6 |
| Motion | AOS · Particles.js · Typed.js · Vanilla JS |
| Validation | express-validator |
| Hardening | helmet · compression · rate-limit · morgan · dotenv |

## Quick start

```bash
# 1. Clone / enter project
cd Nodejs-portfolio

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env
# Edit .env with your email, social links, etc.

# 4. Add resume PDF (optional but recommended)
# Place file at: public/resume/Dushyant_Vishwakarma_Resume.pdf

# 5. Development (auto-reload)
npm run dev

# 6. Production
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

See `.env.example`:

| Variable | Description |
|----------|-------------|
| `NODE_ENV` | `development` or `production` |
| `PORT` | Server port (default `3000`) |
| `APP_URL` | Public URL |
| `OWNER_NAME` / `OWNER_EMAIL` / `OWNER_PHONE` / `OWNER_LOCATION` | Footer & contact |
| `GITHUB_URL` / `LINKEDIN_URL` | Social links |
| `RESUME_FILE` | Filename under `public/resume/` |
| `RATE_LIMIT_*` | Contact form rate limits |

## Project structure (MVC)

```
portfolio/
├── app.js                 # Express entry + middleware stack
├── package.json
├── .env.example
├── config/                # Environment config
├── controllers/           # Route handlers (home, contact)
├── middleware/            # Locals, validation, rate limit, errors
├── routes/                # Route definitions
├── utils/                 # Portfolio content data + async helper
├── views/
│   ├── layouts/           # Main HTML shell
│   ├── pages/             # home, project, 404, 500
│   └── partials/          # Navbar, sections, footer
├── public/
│   ├── css/               # Theme, layout, animations
│   ├── js/                # Client interactions
│   ├── images/            # Project artwork
│   ├── resume/            # PDF resume
│   └── icons/
├── deploy/                # Nginx + PM2 configs
├── Dockerfile
└── docker-compose.yml
```

Content (skills, projects, experience) lives in `utils/portfolioData.js` — edit there to update the site without touching templates.

## Scripts

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm run dev` | Nodemon development server |
| `npm start` | Production (`node app.js`) |

## Features

- Sticky glass navbar · theme toggle (dark default / light)
- Typed.js hero roles · floating DevOps icons · particles
- Animated terminal · counters · AOS section reveals
- Project cards + detail pages (`/projects/:slug`)
- Experience timeline · services · certifications · tools · blog
- Contact form (validated, rate-limited, no database — logs + success UI)
- Scroll progress · cursor glow · back-to-top · loader
- CI/CD, Docker, AWS, architecture visual panels
- Custom 404 / 500 EJS pages

---

## Deployment

### Ubuntu + Nginx + PM2

```bash
# Node 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs nginx

# App
cd /var/www
sudo git clone <your-repo> portfolio
cd portfolio
cp .env.example .env
nano .env
npm ci --omit=dev

# PM2
sudo npm i -g pm2
mkdir -p logs
pm2 start deploy/ecosystem.config.js
pm2 save
pm2 startup

# Nginx
sudo cp deploy/nginx.conf /etc/nginx/sites-available/portfolio
sudo nano /etc/nginx/sites-available/portfolio   # set server_name
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

# SSL (optional)
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

### AWS EC2

1. Launch Ubuntu 22.04/24.04 LTS (t3.micro+).
2. Security group: allow **22**, **80**, **443** (and **3000** only for debugging).
3. SSH in and follow the Ubuntu + Nginx + PM2 steps above.
4. Point Route 53 / domain A record to the Elastic IP.
5. Run Certbot for HTTPS.

### Docker

```bash
# Build & run
docker compose up -d --build

# Or without Compose
docker build -t dushyant-portfolio .
docker run -d -p 3000:3000 --env-file .env --name portfolio dushyant-portfolio
```

Put Nginx (or ALB) in front of the container in production.

---

## Customization checklist

1. Update `utils/portfolioData.js` (bio, projects, experience).
2. Set real social + contact values in `.env`.
3. Drop PDF into `public/resume/`.
4. Replace profile placeholder in About (swap the avatar markup for an `<img>`).
5. Point GitHub/demo URLs on each project.

## License

MIT © Dushyant Vishwakarma
