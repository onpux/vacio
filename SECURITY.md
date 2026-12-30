# Security

## Content-Security-Policy

The static page declares:

```text
default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self';
object-src 'none'; base-uri 'self'; form-action 'self'
```

All scripts and styles are local. `innerHTML` is not used. Chart.js is vendored
and identified in `vendor/THIRD_PARTY_NOTICES.md`.

## GitHub Pages limits

The `<meta>` policy protects resource origins and inline script/style execution
for supported CSP directives. GitHub Pages does not allow repository authors to
set arbitrary HTTP response headers, so `frame-ancestors` and HSTS cannot be
configured here. CSP `frame-ancestors` has no effect in a `<meta>` policy.
