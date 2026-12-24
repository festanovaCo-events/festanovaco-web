# Plataforma FestanovaCo

Decisión. Estado: vigente. Fecha: 2026-08-23.
Alcance: qué se quiere construir, por qué, qué se descarta y cómo queda montado.
Fuera: rediseño tipo Fixdate, cambios de API, reescribir RSVP y mezclar runtimes en una sola página.

## Tabla de contenido

1. Microfrontends por ruta
- 1.1 En qué consiste
- 1.2 Objetivos que cumple

2. Objetivo

3. Razones

4. Qué se quiere lograr con esto y por qué no de otra forma

5. Conclusiones

6. Arquitectura planteada
- 6.1 Mapa
- 6.2 Piezas
- 6.3 Rutas públicas
- 6.4 Rewrite (mismo recorte de prefijo en local y producción)
- 6.5 Flujo
- 6.6 Organización del código Next
- 6.7 Qué ya está y qué falta

7. Alcance a futuro

---

Documentación de intención: qué se quiere construir, por qué, qué se descarta y cómo queda montado. Fecha: 2026-08-23.

Repos:

- Shell Next.js: `festanovaco-web`
- Invitaciones de boda (Angular): `wedding-model-xx`
- Invitaciones de cumpleaños (Angular): `birthday-model-xx`

Dominio público: `festanovaco.com`. Hosting: Vercel.

---

## 1. Microfrontends por ruta

La arquitectura es **microfrontends por ruta**, montada con **rewrites de Vercel (zonas)**.

Cada microfrontend es una aplicación con su repositorio, su deploy y su tecnología. El visitante no cambia de sitio. El DNS de `festanovaco.com` apunta solo al shell Next.js, y Vercel reescribe el prefijo de cada invitación hacia el proyecto Angular de esa zona. El navegador sigue en un único origen. Cada aplicación conserva su página y su runtime.

Una zona es un proyecto Vercel publicado aparte. El rewrite es la regla que une un prefijo público (`/invitations-…`) con el origen de esa zona. El shell no absorbe el código Angular: le cede la ruta.

### 1.1. En qué consiste

- **Shell.** `festanovaco-web` es el proyecto dueño del dominio. Responde las rutas de marketing: `/`, `/wedding`, `/15-anos` y `/birthday`.
- **Zonas de invitación.** Cada celebración es otro deploy. El prefijo público apunta a su origen: `WEDDING_APP_URL`, `FIFTEEN_APP_URL` o `BIRTHDAY_APP_URL`.
- **Cambio de página.** La invitación ocupa la ventana entera. El enlace desde el catálogo es una navegación de documento completo (`<a>`), para que el rewrite ocurra en el servidor.
- **API.** El SPA Angular lee el `token` de la URL y llama a `/v1/invitation/info/:token`. Esa llamada sale de la invitación.

### 1.2. Objetivos que cumple

- Un solo sitio de marca: la invitación se abre en `festanovaco.com`, a pantalla completa, y el invitado se distingue por `token`.
- Equipos y deploys separados: React publica el shell y Angular publica la invitación. Un release no arrastra al otro.
- Reutilizar la invitación Angular que ya existe, enchufada al dominio por su prefijo.
- Crecer por categoría: una mini-web nueva es un repositorio, un rewrite y un prefijo `/invitations-…`.

El mapa, las piezas y las reglas de rewrite de más abajo son el detalle de este patrón.

---

## 2. Objetivo

Tener **un solo sitio de marca** (`festanovaco.com`) donde el visitante vea el marketing y las categorías (bodas, cumpleaños, y más adelante otras), y al pulsar **ir a la invitación** entre a la mini-web real de esa celebración **en el mismo dominio**, a pantalla completa.

El marketing se construye en **Next.js / React**. Cada tipo de invitación es un **proyecto Angular aparte** (hoy bodas; después cumpleaños). Quien sabe React trabaja el shell; quien sabe Angular trabaja la invitación. TypeScript en todos. Deploys independientes. El usuario no nota que son aplicaciones distintas.

---

## 3. Razones

1. **El equipo no comparte un solo stack.** Hay gente de Angular y gente que no. Forzar todo a React o todo a Angular deja fuera a una parte del equipo y tira el código de invitaciones que ya existe.
2. **Son productos distintos.** La web comercial (catálogo, contacto, SEO, landings) no es la invitación (RSVP, countdown, música, token). Mezclarlos en un solo SPA complica releases y responsabilidades.
3. **Ya hay una invitación de bodas en Angular 18** que carga por `?token=` y habla con el API. El objetivo es **enchufarla** al dominio, no reescribirla.
4. **Mismo dominio.** Las URLs deben ser de FestanovaCo (`/wedding`, `/invitations-wedding-model-01?token=…`), no un `*.vercel.app` ni un subdominio por mini-web.
5. **Escalar por categoría.** Bodas y cumpleaños (y otras) son features/productos que se añaden sin reabrir el shell entero.

---

## 4. Qué se quiere lograr con esto y por qué no de otra forma

**Qué se quiere lograr**

- Un visitante entra a `festanovaco.com`, ve categorías, y en bodas pulsa ir a la invitación.
- El navegador abre otra página: `festanovaco.com/invitations-wedding-model-01?token=…`.
- Esa página es el SPA Angular de bodas. Next no pinta React encima ni al lado.
- El token sigue siendo query, como hoy. El API no cambia.
- En local y en Vercel el flujo es el mismo: el shell **reescribe** esa ruta al deploy Angular.

**Por qué no Module Federation**

Module Federation sirve cuando React y Angular tienen que **convivir en el mismo documento** (un widget Angular dentro de una página Next). Aquí la invitación es **otra página a pantalla completa**. Federation entre Next 16 y Angular 18 (esbuild, no webpack) es frágil, no aporta SSR de la invitación y obliga a cambiar el builder de Angular. No resuelve el problema real: equipos y deploys separados bajo un dominio.

**Por qué no un iframe**

Aísla bien, pero empeora historial, móvil, compartir enlace y sensación de “una sola web”. Innecesario si la invitación ya ocupa toda la ventana.

**Por qué no reescribir las invitaciones en Next**

Descartaría el repo Angular actual y a quien trabaja en Angular. El valor está en **reutilizar** esa mini-web.

**Por qué no dejar Angular como sitio único**

La web comercial (home, `/wedding`, `/birthday`) es marketing, SEO y evolución rápida de landings. Next encaja mejor ahí. Angular se queda donde ya aporta: la experiencia de invitación.

**Por qué no subdominios** (`jose-y-luz.festanovaco.com`)

Choca con el mapa de rutas acordado (`/wedding`, `/invitations-wedding-model-01`). Reescrituras en el mismo dominio cumplen marca y enlaces compartibles sin DNS extra por invitación. El invitado se distingue por `token`, no por host.

**Por qué rewrites de Vercel (zonas)**

El DNS apunta solo al proyecto Next. `/invitations-wedding-model-01` y sus assets se proxifican al proyecto Vercel de bodas. El navegador ve un origen. Cada repo se publica solo. Es el patrón de microfrontends por **ruta**, no por runtime compartido.

---

## 5. Conclusiones

- El shell Next es dueño de `festanovaco.com`.
- Cada invitación es un SPA Angular detrás de un prefijo (`/invitations-wedding-model-01`, `/invitations-wedding-model-02`, … según el orden de `WEDDING_APP_URL`).
- React y Angular **no** se mezclan en la misma página.
- El enlace a la invitación debe ser navegación de documento completo (`<a>`), no `next/link`, para que el rewrite se aplique en el servidor.
- En el shell, cada categoría es un **feature** (`src/features/home`, `wedding`, `birthday`). Lo nuevo entra como feature, no como módulo anidado.
- Module Federation queda fuera salvo que un día se necesite un widget Angular **dentro** de una página React.

---

## 6. Arquitectura planteada

### 6.1. Mapa

El navegador no sale de `festanovaco.com`. Next responde las rutas de marketing y reescribe cada prefijo de invitación al deploy Angular correspondiente. Esos SPA llaman al API por su cuenta.

```mermaid
flowchart TB
  browser["Navegador<br/>la URL sigue siendo festanovaco.com"]
  shell["Shell Next.js<br/>festanovaco-web<br/>el DNS apunta a este proyecto"]

  browser -->|"documento completo, no next/link"| shell

  shell -->|"responde"| marketing["/ · /wedding · /15-anos · /birthday<br/>features home, wedding, fifteen, birthday"]
  shell -->|"rewrite WEDDING_APP_URL"| wedding["Angular bodas<br/>wedding-model-xx<br/>/invitations-wedding-model-01, 02, …"]
  shell -->|"rewrite FIFTEEN_APP_URL"| xv["Angular 15 años<br/>xv-model-01, 02<br/>/invitations-xv-model-01, 02"]
  shell -->|"rewrite BIRTHDAY_APP_URL"| birthday["Angular cumpleaños<br/>birthday-model-xx<br/>/invitations-birthday-model-01"]

  wedding -->|"token · el shell no intermedia"| api["API<br/>/v1/invitation/info/:token"]
  xv --> api
  birthday --> api
```

### 6.2. Piezas

| Pieza | Repo | Qué sirve | Dónde se publica |
|-------|------|-----------|------------------|
| Shell | `festanovaco-web` | `/`, `/wedding`, `/15-anos`, `/birthday` | Proyecto Vercel **con el dominio** |
| Bodas | `wedding-model-xx` | SPA de invitación | `wedding-invitations-m01/m02/m03/m04/m05.festanovaco.com` (`WEDDING_APP_URL`) |
| 15 Años | `xv-model-01`, `xv-model-02` | SPA de invitación | `xv-invitations-m01/m02.festanovaco.com` (`FIFTEEN_APP_URL`) |
| Cumpleaños | `birthday-model-xx` | SPA de invitación | `birthday-invitations-m01.festanovaco.com` (`BIRTHDAY_APP_URL`) |

### 6.3. Rutas públicas

| URL | Quién responde |
|-----|----------------|
| `festanovaco.com/` | Next — feature `home` |
| `festanovaco.com/wedding` | Next — feature `wedding` |
| `festanovaco.com/15-anos` | Next — feature `fifteen` |
| `festanovaco.com/birthday` | Next — feature `birthday` |
| `festanovaco.com/invitations-wedding-model-01?token=…` | Angular modelo 01 (rewrite) |
| `festanovaco.com/invitations-wedding-model-02?token=…` | Angular modelo 02 (rewrite) |
| `festanovaco.com/invitations-wedding-model-01/expired?token=…` | Angular modelo 01 |
| `festanovaco.com/invitations-xv-model-01?token=…` | Angular quince modelo 01 (rewrite) |
| `festanovaco.com/invitations-xv-model-02?token=…` | Angular quince modelo 02 (rewrite) |
| `festanovaco.com/invitations-birthday-model-01?token=…` | Angular cumpleaños modelo 01 (rewrite) |

Next **no** define rutas `/invitations-wedding-model-01/*`. Si existiera una página React ahí, taparía el SPA.

### 6.4. Rewrite (mismo recorte de prefijo en local y producción)

- `/invitations-wedding-model-01` → 1.er origen de `{WEDDING_APP_URL}/`
- `/invitations-wedding-model-01/:path*` → `{origen-01}/:path*`
- `/invitations-wedding-model-02` → 2.º origen, etc.
- `/invitations-xv-model-01` → 1.er origen de `{FIFTEEN_APP_URL}/`
- `/invitations-xv-model-02` → 2.º origen de `{FIFTEEN_APP_URL}/`
- `/invitations-birthday-model-01` → 1.er origen de `{BIRTHDAY_APP_URL}/`

Local: `WEDDING_APP_URL=http://localhost:4200`. Producción: URL del deploy Angular en Vercel. La query (`token`, `preview`) se reenvía. `WEDDING_APP_URL`, `FIFTEEN_APP_URL` y `BIRTHDAY_APP_URL` deben estar definidas.

El Angular de bodas debe servirse con `base href` `/invitations-wedding-model-01/` para que JS, CSS y el router no pidan archivos a la raíz de Next.

### 6.5. Flujo

1. El usuario está en `/wedding` (Next).
2. Pulsa ir a la invitación → `/invitations-wedding-model-01?token=…`.
3. Vercel/Next reescribe al SPA Angular.
4. Angular lee el token (ya lo hace) y llama al API (`/v1/invitation/info/:token`).
5. RSVP y expirada siguen en Angular. El shell no intermedia el API.

### 6.6. Organización del código Next

```
src/app/                 → solo rutas (App Router)
src/features/home/
src/features/wedding/
src/features/birthday/   → cada uno es un feature
src/shared/              → header, botones, rutas, rewrites
```

Una categoría nueva en el marketing = un feature nuevo + una ruta en `app/`. Una mini-web nueva = un repo Angular + un rewrite + un prefijo `/invitations-…`.

### 6.7. Qué ya está y qué falta

Hecho: repo `festanovaco-web` con features, landings mínimas y rewrites.

Pendiente en Angular de bodas: `baseHref`, `APP_BASE_HREF`, URLs canónicas con `/invitations-wedding-model-01`, assets relativos, `vercel.json` SPA. Luego dominio en el proyecto Next y `WEDDING_APP_URL` de producción.

---

## 7. Alcance a futuro

- **Más modelos de cumpleaños:** el mismo patrón de quince, con orígenes extra en `BIRTHDAY_APP_URL` y prefijos `/invitations-birthday-model-0X`.
- **Más categorías** (bautizo, xv años, etc.): mismo patrón — feature en Next + SPA Angular + prefijo `/invitations-…`.
- **Landings de marketing:** el shell puede crecer (modelos, contacto, blog) sin tocar las invitaciones.
- **Tipos compartidos:** si hace falta, un paquete de tipos TypeScript entre repos; no implica Federation.
- **Widget Angular dentro de Next:** solo si el producto pide un trozo de Angular *dentro* de una página React. Entonces se reabre el diseño (Federation o web component). No es el caso de la invitación a pantalla completa.
- **Fuera de este alcance ahora:** rediseño tipo Fixdate, cambios de API, reescribir RSVP, y mezclar runtimes en una sola página.

---

## 8. Glosario

Términos de este documento, en el sentido en que aquí se usan.

### 8.1 Shell

`festanovaco-web`, el proyecto Next.js dueño de `festanovaco.com`.

### 8.2 Zona

Proyecto Vercel publicado aparte. El rewrite une su prefijo con su origen.

### 8.3 Rewrite

Regla que entrega un prefijo público (`/invitations-…`) al deploy de esa invitación. El navegador sigue en el mismo dominio.

### 8.4 Token

Identificador del invitado en la query. Distingue a la persona sin un subdominio propio.

### 8.5 Prefijo

Trozo de URL público de una invitación, por ejemplo `/invitations-wedding-model-01`.
