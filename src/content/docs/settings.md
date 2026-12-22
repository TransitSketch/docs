---
title: Settings
description: Every setting in TransitSketch, its default, where to find it, and what it changes.
appVersion: "0.1"
---

Most settings are on the **Settings** page, in three sections:
**Application** (yours, for every project), **Project** (saved in the
project) and **Network** (one Network). Open it from the footer or the
dashboard header. A few more live where you use them: on a Measurement, and
in the Network Editor's **Views** flyout.

## Application

Yours on this computer, for every project.

| Setting | Default | What it does |
| --- | --- | --- |
| **CensusMapper API key** | none | Lets TransitSketch fetch Canadian census data. Free from CensusMapper. See [Census areas](../geographies-and-land-uses/#census-areas). |
| **US Census Bureau API key** | none | Lets TransitSketch fetch US census data and US jobs. Free from the US Census Bureau. |
| **Basemap** | Streets | The map under the Network Editor: **Streets**, **Satellite** or **Hybrid**. Satellite and Hybrid need a map imagery key, which the hosted beta has. Kept in your browser. |
| **Show stop names** | off | Stop names on the sketch map. Kept in your browser. |

Basemap and stop names are also in the Network Editor's **Views** flyout.

## Project

Saved in the project, for all of its Networks and Measurements.

- **Name**: the project's name. You can also **copy** the project (with or
  without its travel times and results) or **delete** it, which cannot be
  undone.

### Travel-time defaults

What a new Measurement's form starts with. Each set of travel times records
the settings it was built with, so changing these never changes Measurements
already made. See [Travel-time settings](../methodology/#travel-time-settings)
for exactly what each does.

| Setting | Default | What it does |
| --- | --- | --- |
| **Getting to and from stops** | walk | Walk or bike to and from transit. |
| **Longest trip** | 90 minutes | Longer trips count as unreachable. No cutoff can be longer. |
| **Longest walk or bike ride** | 20 minutes | The most time on foot (or by bike) in a trip, to and from transit or the whole way. |

Under **Advanced**, **More travel-time defaults**:

| Setting | Default | What it does |
| --- | --- | --- |
| **Walking speed** | 4.8 km/h | |
| **Cycling speed** | 12 km/h | Used when biking to transit. |
| **Bike traffic stress** | 3 | The busiest streets a bike route may use, from 1 (quietest) to 4. |
| **Most rides** | 4 | The most vehicles one trip may board. |
| **Percentile** | 50 | Which of a trip's travel times across the time period to keep. 50 is the median. See [Percentile](../methodology/#percentile). |

### Segment speeds

Under **Advanced**. The average speed, including stops, assumed for each mode
when TransitSketch estimates a segment's travel time from its length. A
change affects only segments drawn or redrawn afterwards.

| Mode | Default |
| --- | --- |
| Bus | 20 km/h |
| Tram, Trolleybus | 18 km/h |
| Subway | 35 km/h |
| Rail | 50 km/h |
| Ferry | 25 km/h |
| Monorail | 30 km/h |
| Cable tram, Aerial lift | 15 km/h |
| Funicular | 10 km/h |

### GTFS import

Under **Advanced**. When TransitSketch imports a GTFS file, it averages each
stop-to-stop travel time over the trips that run it, and flags the average as
unreliable when:

| Setting | Default | What it does |
| --- | --- | --- |
| **Travel-time variation limit** | 0.5 | The times vary more than this (coefficient of variation). |
| **Fewest trips for a reliable travel time** | 30 | Fewer trips than this run it. |

### Download limits

Under **Advanced**. Downloads larger than these are refused before they start.

| Setting | Default |
| --- | --- |
| **Largest road network download** | 2 GB |
| **Largest population grid download** | 2 GB |

## Network

One Network's settings. Choose the Network at the top of the section, or open
them from **Settings** beside a Network on the dashboard or **Network
settings…** in the Network Editor's breadcrumb menu.

| Setting | Default | What it does |
| --- | --- | --- |
| **Name** | | The Network's name. |
| **Week** | the week chosen when it was made | The Monday-to-Sunday week the Network stands for. Moving it keeps routes, departures and time periods, but marks its Measurements out of date. |
| **Travel-time factors** | 1 | One per time period. Slows or speeds up the stop-to-stop times of buses and trolleybuses departing in it, from 0.5 to 3. See [Change travel times](../departures-and-service-days/#change-travel-times). |
| **Agency name**, **Agency URL**, **Agency timezone** | "Default Agency", `https://example.com` and UTC for a Network made from scratch | Under **Advanced**. Written into the Network's [GTFS download](../baseline-and-comparison/#download-a-network-as-gtfs). |
| **Spare vehicles (% of peak)** | 10 | Under **Advanced**. Added to peak vehicles in the fleet-size estimate, rounded up. |

Service days and time periods themselves can't be changed yet; see
[Known limitations](../known-limitations/).

## On each Measurement

When you set up a Measurement, its form starts from the project's
[travel-time defaults](#travel-time-defaults), and you can change them for
that Measurement. It also has **Transit modes** under **Advanced**: which
modes trips may use. See [Travel settings](../measurements-and-results/#travel-settings).

## In the Network Editor

The **Views** flyout keeps its choices in your browser: basemap, stop names,
**Colour routes by** (route colour or speed, with its time period) and **Side
by side where routes share a street** (on by default). See
[Views and Geographies](../sketching/#views-and-geographies).
