---
title: Geographies and land uses
description: Adding census areas, population hexagons, jobs, places and uploads, and the Land uses a Measurement counts.
appVersion: "0.1"
---

A Measurement asks: from each place, how much can people reach? Two things
answer it.

- A **Geography** is a set of areas or points from one source: census areas,
  population hexagons, jobs, places from OpenStreetMap, or your own file. A
  Measurement starts from a Geography (its **From**).
- A **Land use** is one number on each area or point of a Geography, such as
  "2021 population" or "Jobs". A Measurement counts a Land use at its far end
  (its **To**). A Land use with no number, such as "Grocery stores, each",
  counts each area or point as 1. On a Land use with a number, an area or
  point that has none is left out, and the Land uses page says how many:
  "12 of 480 areas have no value and are left out."

Land uses on the same Geography share its areas or points. A **Population** is
a Land use that counts people on the From Geography. A Result uses Populations
to weight its equity measures, for example "Everyone", "Low-income" or
"Seniors".

An **area** is one polygon in a Geography, such as a census area or a hexagon.
Access is measured from, or to, its centre.

## Open the Land uses page

On the dashboard, under **Build**, then **Land uses**, choose **Open land
uses**. The page lists each Geography with its Land uses beneath it.

- The map shows the selected Land use. Choose **Colour by** to pick which
  value shades the areas.
- Choose a Geography's name or a Land use's name to rename it. Names must be
  unique within the project.
- Under each Geography, **ID field for exports** picks the column that
  identifies each area in downloads.
- Removing a Geography removes its Land uses. TransitSketch refuses while a
  Measurement reads it.

:::caution[Screenshot: the Land uses page with census areas on the map coloured by population, and the list of Geographies and Land uses]
:::

## Add a Geography

Choose **Add a geography**. Each source below names the Geography after where
it came from. When one finishes loading, its Land uses are made
automatically: one that counts each area or point, and one for each numeric
column. Columns that look like IDs and census margins of error are skipped.

### Census areas

Use statistical areas, with total population, as a From Geography.

1. Under **From the census**, choose the **Census** and the type of **Areas**
   (dissemination areas or census tracts in Canada; block groups or tracts in
   the US).
2. Choose **Use census areas**.

Areas whose centre is outside the study area are left out. Statistics Canada
data comes through CensusMapper, and US data from the Census Bureau; each
needs a free API key. Where a key is missing, the panel links to **Add one in
app settings**. The study area has to be drawn first.

To add more census data to the areas (income, age, visible minority and so on),
open the Geography and use **Find variables**, then add the ones you want. Each
is fetched once. Choose which of them count as Populations when you build a
Result.

### Population hexagons

Use hexagons with population from GHS-POP, a worldwide 100 m population grid
from the European Commission. They work anywhere, which makes them the choice
where there is no census, but they give total population only: no breakdowns.

1. Under **From the global population grid**, choose a **Hexagon size** and
   the **Minimum people** a hexagon needs to be kept.
2. Choose **Add population hexagons**.

Hexagons centred outside the study area, or with fewer people than the
minimum, are left out. Smaller hexagons give finer results but make a
Measurement slower. The first time, TransitSketch downloads the grid tiles
that cover your study area.

### Jobs

In the US, **Jobs from the US Census** adds one point for each census block
with jobs, counting all jobs and jobs in three earnings bands (from LODES
data). It needs the US Census Bureau key, like US census areas.

### Places from OpenStreetMap

Under **From OpenStreetMap**, choose a preset (grocery stores, for example) or
**Custom tag…**, then **Create geography**. You get one point for each
matching place in the study area, as current as the OpenStreetMap data built
for the project. If that is not built yet, build it on the **Study Area & Road
Network** page first.

### Your own file

Under **From a file**, choose a file, optionally give it a **Name**, then
**Upload**.

- A file can hold areas (each with a centre) or points: GeoJSON, a zipped
  Shapefile, or a CSV with coordinates.
- Numeric columns become Land uses. A column of counts, such as population or
  jobs, is the usual choice.
- A Geography you upload as the From needs areas that cover where people are
  and, for equity measures, Populations on the same areas.

## What to add for a first Measurement

For a first Measurement you need one Geography to start from and one Land use
to count:

- **People to jobs**: census areas (or population hexagons) as the From, and
  a jobs Land use as the To.
- **People to places**: the same From, and a Geography from OpenStreetMap, such
  as grocery stores, as the To.
- **For equity measures**: a From Geography that also carries Populations,
  such as census areas with low-income and senior counts attached.

## Next

- [Measurements and Results](../measurements-and-results/)
