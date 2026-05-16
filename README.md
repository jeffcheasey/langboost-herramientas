# Langboost — Landing Herramientas Gratuitas

## Stack
- **Next.js 14** (App Router)
- **Supabase** (guarda los leads)
- **Resend** (manda el email con el PDF)
- **Vercel** (deploy)

---

## Paso 1 — Subir el PDF a Supabase Storage

1. Entrá a Supabase → **Storage** → **New bucket**
2. Nombre del bucket: `recursos`
3. Marcá **Public bucket** ✅
4. Subí el archivo `LAN_pdf.pdf`
5. Click en el archivo → **Get URL** → copiá esa URL

---

## Paso 2 — Subir el proyecto a GitHub

1. Creá un repo nuevo en github.com (público o privado)
2. En tu terminal, dentro de esta carpeta:

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/langboost-herramientas.git
git push -u origin main
```

---

## Paso 3 — Deploy en Vercel

1. Entrá a vercel.com → **Add New Project**
2. Importá el repo de GitHub
3. En **Environment Variables** agregá estas 4 variables:

| Variable | Valor |
|----------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | Tu Project URL de Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Tu Service Role Key de Supabase |
| `RESEND_API_KEY` | Tu API Key de Resend |
| `PDF_PUBLIC_URL` | La URL pública del PDF en Supabase Storage |
| `FROM_EMAIL` | El email de Resend (ej: onboarding@resend.dev) |

4. Click **Deploy** ✅

---

## Paso 4 — Conectar dominio (opcional)

En Vercel → tu proyecto → **Settings** → **Domains** → agregá `herramientas.langboost.com`

---

## Estructura del proyecto

```
app/
  api/
    subscribe/
      route.js     ← API que guarda en Supabase y manda el mail
  layout.js        ← Layout con fuentes y metadata
  page.js          ← Landing page principal
  page.module.css  ← Estilos
  globals.css      ← Variables CSS globales
```
