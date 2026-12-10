# Can You Bike There?

Updated from the uploaded Lab 7 files. Copy index.html, config.js and style.css into your existing website directory. Keep your existing images and assets. Serve over HTTP (e.g. VS Code Live Server or GitHub Pages), not file://.

## Data Sources

All geographic datasets were obtained from the City of
Seattle's GeoData Open Data Portal in December 2026.

- https://data-seattlecitygis.opendata.arcgis.com/datasets/SeattleCityGIS::existing-bike-facilities-2
- https://data-seattlecitygis.opendata.arcgis.com/datasets/SeattleCityGIS::bike-plus-network
- https://data-seattlecitygis.opendata.arcgis.com/datasets/SeattleCityGIS::multi-use-trails-seattle-only-2
- https://data-seattlecitygis.opendata.arcgis.com/datasets/SeattleCityGIS::bicycle-racks
- https://data-seattlecitygis.opendata.arcgis.com/datasets/2b2fcf14f20c4e66a3c2c6ed538054ef_0
- https://data-seattlecitygis.opendata.arcgis.com/datasets/SeattleCityGIS::park-boundary-outline
- https://data-seattlecitygis.opendata.arcgis.com/datasets/SeattleCityGIS::neighborhood-map-atlas-neighborhoods

## Data Processing

Spatial analysis was conducted in QGIS using EPSG:2926
(NAD83 Washington North, US survey feet). Final datasets
were exported as GeoJSON using EPSG:4326 (WGS 84) for
display using Mapbox GL JS.

Accessibility classifications and statistical results
were independently calculated for this project and are
not official City of Seattle accessibility ratings.

## Statistics and methodology

Charts use the corrected uploaded CSV counts, embedded in config.js. 8,514 business records, including 163 without a neighborhood; 512 deduplicated park features. Parks are displayed by tier without neighborhood percentages. Excellent: network <=100 ft and rack <=50 ft; Good: <=200 and <=150; Moderate: <=500 and <=500; Limited: either distance exceeds 500 ft. Use the best matching tier. Straight-line proximity is not a route or safety measure. Parks use polygon distance as an entrance proxy. SDOT racks are not a complete inventory of all bicycle parking. Verify the business license records are appropriate public-facing destinations.
