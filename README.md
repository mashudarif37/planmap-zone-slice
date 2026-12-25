# planmap-zone-slice

Extract features with a matching zoning code. Requires Node.js 18+.

## Install from GitHub

Replace `OWNER` with the GitHub account hosting this repository.

```sh
npm install --global github:OWNER/planmap-zone-slice
```

## Use with QGIS

Export your layer as GeoJSON, then run

```sh
planmap-zone-slice zone R1 < layer.geojson > result.geojson
```

Matches text and numeric codes exactly, including case. Missing codes are skipped. The output omits the original collection bounding box.

Open the resulting GeoJSON in QGIS.
