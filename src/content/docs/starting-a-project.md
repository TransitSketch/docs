---
title: Starting a project
description: Creating a project, drawing its study area, building the road network and adding a transit feed.
appVersion: "0.1"
---

A project is one place. It holds a study area and its road network, plus the
transit feeds, Networks, Geographies, Land uses, Measurements and Results you
make for it. Feeds from several agencies can share one project.

## Create the project

1. On **Home**, choose **New Project**.
2. Under **Project name**, name it after the place, such as "Waterloo Region".
3. Choose **Create Project**.

The new project opens on its **Project Dashboard**. It stays in the app's own
storage folder, one `.sketch` file for each project. Do not put that folder in
OneDrive, Dropbox or another synced folder: the project file can be corrupted.
To move or back up a project, use **Export Project** on the dashboard, and
**Import Project** on **Home** to bring it back.

## Study area and road network

Under **Study area**, choose **Study Area & Road Network**. This page has two
jobs: say where your project is, and build the streets that routes follow.

### Draw the study area

1. On the map, click to place the corners of a polygon around the area you
   care about. Cover everything you want to sketch or measure.
2. Click the first corner again to close the polygon.

While drawing, right-click removes the last corner and Esc clears the whole
outline. Any transit feed you have already uploaded appears as a shaded area.
Hover it to see what it is, and draw your boundary to cover it.

:::caution[Screenshot: the Study Area & Road Network page with a closed polygon drawn over a city and a shaded feed extent beside it]
:::

:::caution
The study area is locked once the project has a Network. Draw it with care,
and wider rather than tighter: stops can only be placed inside it.
:::

### Build the road network

1. Choose **Confirm study area**. This usually takes a minute or two.
2. TransitSketch fetches the streets inside the area from OpenStreetMap. The
   page shows two steps side by side, the OpenStreetMap extract and then the
   road network built from it. The road network starts by itself once the
   extract is ready.
3. The status at the top of the page reads **Ready** when both are done.

If a step fails, choose **Retry** on it. Choose **Rebuild** to build it
again.

Two things depend on the road network:

- **Routes you sketch follow the streets.** Without it they draw as straight
  lines.
- **Measurements need it** to work out walking to and from stops.

Under **Advanced**, **upload your own OSM extract** if you need a routable
`.pbf` that TransitSketch cannot fetch. An uploaded extract takes priority over
the fetched one.

## Add a transit feed (optional)

A transit feed is a GTFS `.zip` from an agency that serves the study area. Use
one to start a Network from existing service. You can also sketch a Network
without any.

1. On the dashboard, under **Transit feeds**, choose **Open transit feeds**.
2. Under **Upload a feed**, choose the `.zip`, then **Upload**.
3. Wait for the feed's status to read **Ready**. It is read and validated
   once, then reused for any number of Networks.

Each feed shows its agency, its route count and its dates, and a validation
result: **Validated, no issues**, or a count of errors and warnings. Choose
**View report** to read them.

A warning triangle on a feed means its extent falls outside the study area.
Redraw the study area (if the project has no Network yet) or add a different
feed.

:::caution[Screenshot: the Transit Feeds page with one feed Ready, its route count and the Validated, no issues badge]
:::

To turn a feed into a Network, see
[The Baseline and Comparison Networks](../baseline-and-comparison/#from-a-feed).

## Next

- [The Baseline and Comparison Networks](../baseline-and-comparison/)
- [Geographies and land uses](../geographies-and-land-uses/), which you need before measuring.
