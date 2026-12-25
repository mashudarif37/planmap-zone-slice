# planmap-zone-slice

Extract features with a matching zoning code. Requires Node.js 18+.

## How it works

```text
All zones  →  match zone = R1  →  R1 parcels only
```

![Parcels A and C match R1 and appear in the output. Parcel B has zone C2.](docs/example.png)

## Install from GitHub

```sh
npm install --global github:mashudarif37/planmap-zone-slice
```

## Use with QGIS

Export your layer as GeoJSON, then run

```sh
planmap-zone-slice zone R1 < layer.geojson > result.geojson
```

Matches text and numeric codes exactly, including case. Missing codes are skipped. The output omits the original collection bounding box.

Open the resulting GeoJSON in QGIS.
