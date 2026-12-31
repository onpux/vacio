# Vacío: sitio estático de demostración con Chart.js

El sitio está hecho con HTML, CSS y JavaScript, y usa Chart.js localmente para
mostrar tres demostraciones con datos simulados:

- Curvas ficticias de COVID-19, no datos epidemiológicos reales.
- Películas ficticias con valores simulados, no datos de IMDb ni TMDB.
- Hábitos de consumo simulados.

No depende de Python, Pandas, Matplotlib ni Seaborn para el sitio o sus gráficos.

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

## Licencia

MIT. Consulta [LICENSE](LICENSE).
