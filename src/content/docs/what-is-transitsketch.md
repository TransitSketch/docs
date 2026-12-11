---
title: What TransitSketch is for
description: Sketching a transit Network, then measuring who it serves, and what TransitSketch does not do.
appVersion: "0.1"
---

TransitSketch is a planning tool built around GTFS. You sketch a transit
Network on a map, give it service, then measure how much of the city people
can reach on it and who gains or loses when it changes.

It is built for researchers, advocates and planners. It runs on your own
computer (or as a hosted beta) and keeps each project in a single file.

## What you do with it

1. **Sketch a Network.** Draw routes in the Network Editor, or start from an
   existing GTFS feed. See [Sketching in the Network Editor](../sketching/).
2. **Give it service.** Set departures for each variant, by service day and
   time period. See [Departures and service days](../departures-and-service-days/).
3. **Measure access.** A Measurement counts how many opportunities (jobs,
   grocery stores, people) people can reach from each area within a travel
   time. See [Measurements and Results](../measurements-and-results/).
4. **Compare.** Measure a Baseline and a Comparison Network the same way and
   see who gains, who loses, and whether transport disadvantage shrinks. See
   [The Baseline and Comparison Networks](../baseline-and-comparison/).
5. **Export.** Save a Result, then download its charts, maps and data.

## What it does not do

### It is not a GTFS editor

GTFS is a file format that TransitSketch reads: you can start a Network from a
feed. You never see or edit trips, stop times or calendar entries. You draw
routes and set departures, and TransitSketch works out the rest. Writing a
Network back out as GTFS is not yet available in the app; see [Known
limitations](../known-limitations/). If you need to fix a single field in a
feed, use a tool built for that.

### It is not a ridership model

TransitSketch measures **access**: what people can reach, and how long it
takes. It does not forecast how many people will ride, how they will choose
between modes, or what a Network will earn. A Network that scores well on
access can still attract few riders.

## Where to go next

- To look around first, import a [sample project](../getting-started/sample-projects/).
- To start your own, read [Starting a project](../starting-a-project/).
- For how the numbers are calculated, see the [Methodology](../methodology/).
