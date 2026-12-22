"""Convert a north-up EPSG:4326 GeoTIFF to the viewer's elevation grid."""
import argparse
import json
from pathlib import Path


def convert(source: Path, resolution: int) -> dict:
    from PIL import Image

    with Image.open(source) as image:
        tags = image.tag_v2
        keys = tags.get(34735, ())
        entries = [keys[i:i + 4] for i in range(4, len(keys), 4)]
        epsg = next((v for key, location, count, v in entries if key == 2048 and location == 0), None)
        if epsg != 4326:
            raise ValueError("Se requiere un GeoTIFF geográfico EPSG:4326. Reproyectá el raster antes de convertirlo.")
        if 34264 in tags or 33550 not in tags or 33922 not in tags:
            raise ValueError("Se requiere un raster norte-arriba con PixelScale y Tiepoint.")
        scale, tie = tags[33550], tags[33922]
        dx, dy = float(scale[0]), float(scale[1])
        if dx <= 0 or dy <= 0:
            raise ValueError("Escala de píxel inválida.")
        width, height = image.size
        west = float(tie[3]) - float(tie[0]) * dx
        north = float(tie[4]) + float(tie[1]) * dy
        # PixelIsArea is assumed. Point rasters need a half-pixel adjustment.
        raster_type = next((v for key, location, count, v in entries if key == 1025 and location == 0), 1)
        if raster_type == 2:
            west -= dx / 2
            north += dy / 2
        nodata = tags.get(42113)
        if isinstance(nodata, bytes):
            nodata = nodata.decode().strip("\x00 ")
        try:
            nodata = float(nodata)
        except (TypeError, ValueError):
            nodata = None
        ratio = min(1, resolution / max(width, height))
        cols, rows = max(2, round(width * ratio)), max(2, round(height * ratio))
        sampled = image.resize((cols, rows), Image.Resampling.NEAREST)
        values = list(sampled.getdata())
        if any(isinstance(v, tuple) for v in values):
            raise ValueError("Se requiere una banda de elevación numérica.")
        if any(nodata is not None and float(v) == nodata for v in values):
            raise ValueError("La grilla contiene NoData. Completá o recortá el raster antes de convertir.")
        return {
            "type": "ElevationGrid", "crs": "EPSG:4326", "units": "m",
            "bounds": [west, north - height * dy, west + width * dx, north],
            "rows": rows, "cols": cols,
            "values": [[float(v) for v in values[r * cols:(r + 1) * cols]] for r in range(rows)],
            "source": source.name
        }


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--resolution", type=int, default=96)
    args = parser.parse_args()
    if not 2 <= args.resolution <= 200:
        parser.error("resolution debe estar entre 2 y 200")
    try:
        result = convert(args.source, args.resolution)
        args.output.write_text(json.dumps(result, allow_nan=False), encoding="utf-8")
        print(f"Grilla guardada en {args.output}")
    except (ValueError, OSError, ImportError) as error:
        parser.exit(1, f"{error}\n")
