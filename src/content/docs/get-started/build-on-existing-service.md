---
title: Build on existing service
description: Import an agency's GTFS as a Baseline, change a copy of it, and compare the two.
appVersion: "0.1"
---

This path takes you from an empty TransitSketch to a comparison: today's
service as the Baseline, a changed copy as the Comparison, and who gains from
the change. It is the usual way to test a proposal. Each step links to the
guide that covers it in full.

Allow about an hour, most of it waiting for the road network and the two
Measurements.

## 1. Create a project and its study area

1. On **Home**, choose **New Project**, name it after the place, and choose
   **Create Project**.
2. On the dashboard, under **Study area**, choose **Study Area & Road
   Network**.
3. Draw a polygon around the area the agency serves, and choose **Confirm
   study area**.

The road network builds in a minute or two while you carry on. See
[Starting a project](../../starting-a-project/).

:::caution
Draw the study area wide enough for the whole service you want to measure. It
is locked once the project has a Network, and Measurements cover only what is
inside it.
:::

## 2. Add the agency's GTFS file

1. On the dashboard, under **GTFS files**, choose **Open GTFS files**.
2. Choose **Find GTFS feeds**. TransitSketch lists the agencies serving your
   study area from the Mobility Database, best match first.
3. Tick the agency, and choose **Download**.

If the agency is not listed, or you need an older timetable, upload its GTFS
`.zip` under **Upload a GTFS file** instead. Wait for the file to read
**Ready**. See [Add GTFS files](../../starting-a-project/#add-gtfs-files-optional).

## 3. Make the Baseline from it

1. On the dashboard, under **Build**, then **Networks**, choose **From a GTFS
   file** on the **New network** line.
2. Under **GTFS file**, choose the one you just added.
3. Choose the **Week to import**: a normal week inside the file's dates, not
   one with a holiday.
4. Name it, such as "Today", and choose **Create Network**.

TransitSketch reads the file into routes, variants, stops and departures, and
opens the Network Editor. See [From a GTFS file](../../baseline-and-comparison/#from-a-gtfs-file).

:::caution[Screenshot: the Network Editor right after importing a GTFS file, with the agency's routes on the map]
:::

## 4. Make the Comparison

Never edit the Baseline itself: change a copy.

1. In the Network Editor, choose the Network name in the breadcrumb, then
   **Duplicate this network**.
2. Name the copy for the change, such as "Route 7 every 10 min", and choose
   **Duplicate**.

The copy opens in the Network Editor. See
[Duplicate a Network](../../baseline-and-comparison/#duplicate-a-network).

## 5. Change one thing

A first comparison is clearest with a single change. For example, make one
route more frequent:

1. Choose the route on the map, and its variant in the panel.
2. Choose the **Time** tab, then the **Weekday** bar.
3. Under **Set a headway for**, choose **AM Peak**, type a shorter **Minutes
   between departures**, and choose **Apply**.
4. If the route has a variant for the other direction, choose **Apply** *n*
   **min to the other variant** in the note that appears.

See [Set a headway](../../departures-and-service-days/#set-a-headway). Other
changes to try: extend a route in [Sketching](../../sketching/#continue-a-route),
or draw a new one.

## 6. Add who and what to measure

1. On the dashboard, under **Build**, then **Land uses**, choose **Open land
   uses**, then **Add a geography**.
2. Add census areas, for where people are. To see who gains, open the
   Geography and use **Find variables** to add counts such as low-income
   residents.
3. Add what people reach: jobs, or places from OpenStreetMap such as grocery
   stores.

See [Geographies and land uses](../../geographies-and-land-uses/).

## 7. Measure both Networks the same way

1. On the dashboard, choose **New measurement**.
2. Choose the Baseline Network, **Weekday** and **AM Peak**, your census areas
   as **From** and your jobs or places as **To**. Keep **Cumulative
   opportunities** within 30 minutes. Choose **Save**.
3. On the saved Measurement, choose **Duplicate**. Change only the
   **Network**, to the Comparison, and choose **Save**.

Duplicating keeps every other setting the same, so the only difference
between the two is your change. Both compute on their own; the first takes a
few minutes. See [Measurements and Results](../../measurements-and-results/#set-up-a-measurement).

## 8. Compare

1. When both are **Ready**, on the dashboard, under **Compare**, choose **Open
   compare**.
2. Under **What you're viewing**, choose the Baseline Measurement for
   **Baseline** and the Comparison Measurement for **Comparison**.
3. Choose **Map** to see where access changes, or **Equity measures** to see
   who gains and whether transport disadvantage shrinks.
4. Choose **Save** and name the Result to keep it.

See [Read the map](../../measurements-and-results/#read-the-map) and
[Read the equity measures](../../measurements-and-results/#read-the-equity-measures).

:::caution[Screenshot: the results viewer comparing the two Measurements, the map shaded by change in access]
:::

## Where next

- [The Baseline and Comparison Networks](../../baseline-and-comparison/)
  explains how the comparison is judged.
- To download charts, maps and data, see [Download](../../measurements-and-results/#download).
