# Nexus website

Source code for the official Nexus website. GitHub access is currently restricted to
collaborators in the private [nexus-website repository](https://github.com/Un1u6ky/nexus-website).

```sh
npm ci
npm run dev
npm run build
```

Use Node.js 22.23.4 or newer. Astro builds static files into `dist/`.
The English page is served at `/` and the Russian page at `/ru/`.

The website's original software and associated technical documentation are
available under the [MIT license](LICENSE). The Nexus name, logos, visual
identity and marketing materials are governed by the [brand terms](BRAND.md).
Third-party components retain their own licenses. The
[Nexus application](https://github.com/Un1u6ky/nexus) uses GPL-3.0-or-later.

See [CONTRIBUTING.md](CONTRIBUTING.md) for issue reporting, pull requests and
secret handling.

See [DEPLOYMENT.md](DEPLOYMENT.md) for Cloudflare Pages and release-triggered
builds (Russian).
