# BPB reverse proxy

This service forwards HTTP and WebSocket requests to the fixed upstream origin `https://soloveyvpn.pages.dev`.

## Deploy

1. Open https://render.com/deploy?repo=https://github.com/kasnysys/bpb-reverse-proxy
2. Sign in to Render and review the service settings.
3. Choose the Free instance if it is offered for your account and region.
4. Deploy the service.
5. Open the generated `onrender.com` URL and append the panel path:

`/zeq_Js8f-DwzHtboTT88W-/panel`

The free service may spin down after inactivity and take time to wake up. The panel path is not stored in this repository.

## Health check

`/__health` returns `ok`.

## Notes

- The proxy has a fixed upstream; it is not an arbitrary open proxy.
- HTTP redirects pointing back to the upstream origin are rewritten to relative paths.
- WebSocket upgrades are forwarded.
- This repository does not contain panel credentials or the private panel path.