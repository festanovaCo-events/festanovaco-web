# FestanovaCo (shell Next.js)

Sitio principal de [festanovaco.com](https://festanovaco.com). Las invitaciones de boda viven en los repos Angular (`wedding-model-01`, `wedding-model-02`, …) y se sirven en el mismo dominio con rewrites:

- Modelo 01 → `/invitations-wedding-model-01`
- Modelo 02 → `/invitations-wedding-model-02`
- Modelo 03 → `/invitations-wedding-model-03`
- Modelo 04 → `/invitations-wedding-model-04`
- Modelo 05 → `/invitations-wedding-model-05`

El primer modelo de quince vive igual: la URL pública es `festanovaco.com/invitations-xv-model-01` y el origen del rewrite es `https://xv-invitations-m01.festanovaco.com` (`FIFTEEN_APP_URL`, o ese origen si la variable se omite). El segundo origen de esa variable corresponde a `/invitations-xv-model-02`.

`BIRTHDAY_APP_URL` es opcional. Cuando exista el SPA de cumpleaños, activa el rewrite de `/invitations-birthday`.

Los subdominios `wedding-invitations-m01/m02/m03/m04/m05.festanovaco.com` son el origen de cada SPA Angular de bodas (destino de los rewrites). La URL pública sigue siendo `festanovaco.com/invitations-wedding-model-0X`. En Vercel, `WEDDING_APP_URL` debe apuntar a esos subdominios (con `https://`). Los proyectos Angular no deben redirigir esos hosts de vuelta a `festanovaco.com`, o se crea un bucle.

Documentación: [docs/README.md](./docs/README.md). Arquitectura, razones y alcance: [docs/architecture/arquitectura.md](./docs/architecture/arquitectura.md).

## Estructura (features)

- `src/app` — rutas de App Router. Solo componen páginas; no hay lógica de negocio.
- `src/features/<feature>` — cada dominio es un feature (`home`, `wedding`, `fifteen`, `birthday`). Lo nuevo entra aquí.
- `src/shared` — layout, botones y config usados por más de un feature.

No hay página Next en `/invitations-wedding-model-01`, `-02`, etc., ni en `/invitations-xv-model-01`. Esas rutas se reescriben a cada SPA Angular según el orden de `WEDDING_APP_URL` y `FIFTEEN_APP_URL`. `/invitations-wedding` redirige al modelo 01 de bodas, y `/invitations-15-anos` al modelo 01 de quince.

## Arranque local

En este repo:

```bash
cp .env.example .env.local
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000), `/wedding`, `/15-anos` y `/birthday`.

Para ver la invitación Angular de bodas detrás del rewrite, en `wedding-model-01` (puerto 4200; opcionalmente `wedding-model-02` en otro puerto):

```bash
ng serve
```

Luego entra a `http://localhost:3000/invitations-wedding-model-01?token=...`. El CTA de `/wedding` usa `WEDDING_DEMO_TOKEN` si está en `.env.local`. El de `/15-anos` usa `FIFTEEN_DEMO_TOKEN`. Si `FIFTEEN_APP_URL` se omite, `/invitations-xv-model-01` apunta al modelo publicado. Con varios orígenes en `WEDDING_APP_URL`, también existen `/invitations-wedding-model-02`, `-03`, etc.

El enlace a la invitación es un `<a>` de página completa, no `next/link`, para que el rewrite llegue al servidor.

## Scripts

- `npm run dev` — desarrollo
- `npm run build` — producción
- `npm run start` — servir el build
- `npm run typecheck` — TypeScript
- `npm run lint` — ESLint
