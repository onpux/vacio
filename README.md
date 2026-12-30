# Vacío: demostración segura de análisis en HTML

Versión conservada de las tres demostraciones originales:

- Curvas simuladas de COVID-19.
- Tabla y gráfico de una muestra de películas.
- Tabla y gráfico de hábitos de consumo simulados.

Chart.js 4.5.1 está autohospedado en `vendor/`. Las licencias y hashes están
documentados en `vendor/THIRD_PARTY_NOTICES.md`.

## Ejecutar

Abrir `index.html` desde un servidor estático. No requiere npm ni un backend.

## Verificación

```bash
python3 -m unittest discover -s tests -v
node --check app.js
```

Las pruebas verifican la ausencia de `<script>/<style>` inline, `innerHTML`,
CDNs mutables, CSP estricta y consistencia del archivo vendor. No ejecutan un
navegador ni sustituyen una revisión visual/funcional de Chart.js.
