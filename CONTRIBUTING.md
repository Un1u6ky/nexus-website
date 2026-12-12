# Contributing to the Nexus website

The [website repository](https://github.com/Un1u6ky/nexus-website) is currently
private. Contributors need GitHub access to clone it, open issues and submit
pull requests.

Use the website's issue templates to report a broken page, incorrect content or
an improvement. Report application issues in the
[Nexus application repository](https://github.com/Un1u6ky/nexus/issues).
Report suspected security issues or exposed credentials privately to
[nexus_app_feedback@proton.me](mailto:nexus_app_feedback@proton.me).

## Local development

Use Node.js 22.23.4 or newer and npm.

```sh
npm ci
npm run dev
npm run build
```

In your pull request, describe the change, link the related issue when
applicable and list the checks you ran. Check both the English and Russian pages
when editing shared layout or navigation. Include screenshots for visual changes
when they help reviewers.

Contribute code and technical documentation that you have the right to submit
under the [MIT license](LICENSE). For changes to logos, branding or marketing
content, follow the [brand terms](BRAND.md) and document the source and permission
for any material you add.

## Secrets

Store secrets, API tokens and Deploy Hook URLs only in protected environment
variables or the GitHub Actions **Secrets** store. In workflows, use the
`secrets` context for credentials and pass them only to the step that needs
them. Keep them out of source, committed environment files, frontend
configuration (including Astro's `PUBLIC_` variables), generated pages, build
artifacts, logs and issue or pull request attachments.

Store any Cloudflare Pages Deploy Hook URL used for release-triggered builds as
a GitHub Actions secret in the repository that runs the deploy workflow. This
project's local development and static build require no credentials.
