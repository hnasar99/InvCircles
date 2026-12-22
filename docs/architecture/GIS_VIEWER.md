# Visor geográfico del prototipo

## Entradas

El visor recibe una grilla `ElevationGrid` y una `FeatureCollection` GeoJSON. Los datos incluidos son sintéticos. Cada proyecto puede importar sus propios archivos desde **Atlas → Importar datos GIS**. La importación se guarda en el almacenamiento local del navegador.

La grilla usa EPSG:4326, coordenadas en orden longitud/latitud, elevaciones en metros y límites `[oeste, sur, este, norte]`. Las filas avanzan de norte a sur y las columnas de oeste a este. Máximo 200 × 200 muestras, sin NoData. Los archivos de ejemplo se descargan desde el diálogo de importación.

GeoJSON admite Point, LineString y Polygon dentro de los límites de la grilla. Cada elemento incluye `properties.kind` con uno de estos valores

- `concession` para límites de concesión.
- `road` para accesos.
- `infrastructure` para instalaciones.
- `geology` para unidades interpretadas.
- `evidence` para referencias documentales.

Se pueden incluir `name`, `evidence` y `description`. Seleccionar un elemento en el visor abre su referencia. Las capas se activan individualmente.

## Conversión de GeoTIFF

El conversor requiere Python y Pillow.

```bash
python3 scripts/geotiff_to_grid.py terreno.tif terreno.json --resolution 96
```

Acepta raster numérico de una banda, norte-arriba, EPSG:4326, con PixelScale y Tiepoint. Los raster proyectados, rotados o con NoData requieren preparación GIS previa. La conversión remuestrea a vecino más cercano. El resultado se importa como grilla.

## Visualización y límites

El visor usa Canvas con proyección local aproximada, interpolación bilineal de elevaciones y exageración vertical de 1,8×. Las coordenadas se transforman a una superficie local aproximada en metros. La visualización geológica colorea las unidades suministradas como polígonos.

La herramienta permite rotación, zoom, selección de elementos y capas. La ficha y la propuesta de cartera están disponibles desde el flujo de proyectos. Los archivos originales permanecen fuera de la aplicación.

Para producción conviene evaluar un motor geoespacial como CesiumJS, teselas de terreno y ortofoto, un sistema de referencia adecuado al área y servicios de publicación de capas. El prototipo aún no incluye ortofotos, nubes de puntos ni modelos geológicos volumétricos. Las capas importadas requieren validación profesional de su procedencia y precisión.
