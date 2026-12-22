---
title: Start from scratch
description: Draw a Network from nothing, give it service, and measure what people can reach on it.
appVersion: "0.1"
---

This path takes you from an empty TransitSketch to a first Measurement of a
Network you draw yourself. It suits a new line, a city with no GTFS, or simply
learning the editor. Each step links to the guide that covers it in full.

Allow about half an hour, most of it waiting for the road network and the
first Measurement.

## 1. Create a project

1. On **Home**, choose **New Project**.
2. Name it after the place, such as "Waterloo Region", and choose **Create
   Project**.

The project opens on its **Project Dashboard**, which lists the steps in the
order you work. See [Create the project](../../starting-a-project/#create-the-project).

## 2. Draw the study area and build the road network

1. Under **Study area**, choose **Study Area & Road Network**.
2. Click to place the corners of a polygon around the area you care about,
   and click the first corner again to close it. Draw it wider rather than
   tighter: stops can only go inside it, and it is locked once the project has
   a Network.
3. Choose **Confirm study area**.

TransitSketch fetches the streets from OpenStreetMap and builds the road
network, usually in a minute or two. You can carry on meanwhile. See
[Study area and road network](../../starting-a-project/#study-area-and-road-network).

:::caution[Screenshot: the Study Area & Road Network page with a closed polygon drawn and the road network Ready]
:::

## 3. Make an empty Network

1. Back on the dashboard, under **Build**, then **Networks**, choose **From
   scratch** on the **New network** line.
2. Name it, such as "My sketch", and choose the **Week** it stands for.
3. Choose **Create Network**.

The Network Editor opens on an empty map. See
[From scratch](../../baseline-and-comparison/#from-scratch).

## 4. Draw a route

1. In the tool rail, choose **New route** (or press **D**).
2. Give it a **Route number**, a **Name**, a **Mode** and a **Colour**, then
   choose **Create & Start Sketching**.
3. Click the map for the first stop. Then:
   - **click** to add a bend in the line (a waypoint);
   - **Shift**+click to add a stop.
4. Press **Enter** to finish.

With the road network built, the line follows the streets. See
[Draw a route](../../sketching/#draw-a-route).

:::caution[Screenshot: a route being drawn, with the Drawing banner, a few stops and the line following the streets]
:::

To run both ways, choose **New variant**, then **Reverse a variant**. See
[Variants](../../sketching/#variants).

## 5. Give it service

A route runs only when it has departures.

1. With the route selected, choose the **Time** tab in the panel.
2. Pick the **Weekday** bar in **Service by day**.
3. Under **Set a headway for**, choose a time period such as **AM Peak**,
   type the **Minutes between departures**, such as 10, and choose **Apply**.
4. Repeat for the other periods and days you want it to run.

See [Edit departures](../../departures-and-service-days/#edit-departures).

## 6. Add who and what to measure

A Measurement counts what people can reach from where they are, so it needs a
Geography to start from and a Land use to count.

1. On the dashboard, under **Build**, then **Land uses**, choose **Open land
   uses**, then **Add a geography**.
2. For where people are: under **From the census**, add census areas. Where
   there is no census, add **population hexagons** instead.
3. For what they reach: add places from OpenStreetMap, such as grocery stores.

Each takes a minute or so to load. See [What to add for a first
Measurement](../../geographies-and-land-uses/#what-to-add-for-a-first-measurement).

## 7. Measure

1. On the dashboard, choose **New measurement**.
2. Choose your Network, **Weekday** and **AM Peak**.
3. Under **From**, choose the census areas (or hexagons); under **To**, the
   grocery stores.
4. Under **How**, keep **Cumulative opportunities** within 30 minutes.
5. Choose **Save**.

It computes on its own. The first one takes a few minutes while TransitSketch
builds the travel times. See [Set up a Measurement](../../measurements-and-results/#set-up-a-measurement).

## 8. See the result

When the Measurement is **Ready**, choose **View**. The map shades each area
by how many grocery stores can be reached within 30 minutes on your Network.
See [Read the map](../../measurements-and-results/#read-the-map).

:::caution[Screenshot: the results viewer map for a first Measurement, areas shaded by grocery stores reachable]
:::

## Where next

- To test a change, duplicate your Network, change the copy (a shorter
  headway, a longer route), measure it the same way and compare the two.
  [Build on existing service](../build-on-existing-service/) walks through a
  comparison.
- Shape your route further in [Sketching in the Network Editor](../../sketching/).
