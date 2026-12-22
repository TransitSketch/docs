---
title: Known limitations
description: What the beta does not do yet.
appVersion: "0.1"
---

This is a first draft of what the beta does not do yet. It describes
TransitSketch 0.1.

## Networks and sketching

- **Downloaded GTFS covers the basics.** [Download GTFS](../baseline-and-comparison/#download-a-network-as-gtfs)
  gives routes, stops, departures and shapes. Fares, transfers and other
  extras are not included.
- **Stops stay inside the study area.** You cannot place a stop outside it, and
  the study area is locked once the project has a Network.
- **Only buses, trams and trolleybuses follow roads.** Other modes draw as
  straight lines between stops. Without a built road network, everything does.
- **Waypoints are held in your browser until the next stop.** Reload the page
  mid-drawing and the waypoints since the last stop are lost.
- **Time period names and boundaries cannot be edited.** In a Network's
  settings you can change a period's travel-time factor, and the week, but not
  the service days or the periods themselves. The factor applies to buses and
  trolleybuses only.
- **Imported GTFS files are read for routes, stops and departures only.** Fares,
  transfers, pathways, flex service and other GTFS extras are ignored, as is
  `frequencies.txt`.

## Geographies and land uses

- **Census data covers Canada and the US.** Elsewhere, use population
  hexagons or upload your own file.
- **Population hexagons give total population only**, with no breakdowns by
  income or age, and census data cannot be added to them.
- **Census data cannot be spread onto your own areas.** Uploaded areas get
  census data only by matching a census ID.
- **US census data uses the latest five-year survey only**, with no choice of
  year and no warning for unreliable estimates.
- **Jobs from a census source exist for the US only.** In Canada, upload a
  Geography with jobs.
- **Land use values cannot be edited in the app.** To change a value, change
  your file and upload it again.

## Measurements and Results

- **Measurements are fixed once made.** To change one, duplicate it.
- **One travel-time build runs at a time.** Others queue. A large study area
  can take several minutes.
- **A very large study area can run out of memory.** The Measurement fails
  with a message that says so; see [Follow a Measurement](../measurements-and-results/#follow-a-measurement).
- **A Result compares Measurements from the same Geography only**, and a
  count against a travel time shows no change.

## Hosted beta

- **A Session ends after 30 minutes of inactivity.** See [Hosted beta](../hosted-beta/#the-session-banner).
- **Starting takes a minute or two**, and longer the first time after a new
  version.

## Report something that is missing

In the hosted beta, choose **Send feedback** in the top bar and pick **Idea**.
See [Send feedback](../hosted-beta/#send-feedback).
