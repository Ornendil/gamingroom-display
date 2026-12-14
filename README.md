# Gamingroom Display Screen

This is the display screen where the kids can see who's playing and when their time is up.

<img width="1912" height="926" alt="gamingroom-display" src="https://github.com/user-attachments/assets/0723d8e0-695c-442c-8c16-4c7fda2751f9" />

## Dependencies

This app doesn't really make sense without first installing [gamingroom-API](https://github.com/Ornendil/gamingroom-API) and [gamingroom-admin](https://github.com/Ornendil/gamingroom-admin).

## Install

1. Change `API_ROOT` to wherever you installed the admin panel (i.e. where the "public" folder of the API is exposed to the internet). I was stupid and committed to calling my app `gamingrom` and then changed my mind and started using `gamingroom` instead, so the default here is `gamingrom`, even though it's `gamingroom` everywhere else.

2. I don't think there's anything more you have to edit, but I'm probably wrong.

3. Build the app. Instructions for this are below.

4. Put the contents of the `build` folder on your server.

## Development

In the project directory, run:

#### `npm install`

Installs the project dependencies.

#### `npm run dev`

Starts the Vite development server on [http://localhost:3000](http://localhost:3000).  
The `/api` routes are proxied to `http://localhost:3002`.

#### `npm start`

Alias for `npm run dev`.

#### `npm run build`

Builds the app for production into the `build` folder.

#### `npm run preview`

Serves the production build locally for a quick verification pass.

## Notes

The app is configured to build with the `/skjerm/` base path so it can continue to be served from that subpath.


## Tenant early start

`earlyStartMinutes` in the API tenant's `tenant.json` controls the early-start
window. The public `/api/tenant/` response exposes it. The default is **10**;
set **15** for a quarter-hour window, or **0** to disable early start.
Use an integer from 0 to 1440; missing or invalid values fall back to 10.

The admin reservation's start and end times remain authoritative and unchanged.
An existing reservation covering the current time takes priority. The agent
allows the next player to begin within the configured window; the display uses
that same window for “Skal snart spille”, without claiming the player has started.
The agent refreshes settings with session polling and retains the last successful
setting on tenant API failure (initially 10). The display loads settings when
opened; reload it after changing tenant configuration.
