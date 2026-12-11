---
title: The Baseline and Comparison Networks
description: What the Baseline and the Comparison are for, how to make a Network, and how to duplicate one.
appVersion: "0.1"
---

A Network is one version of a project's transit service: its routes, variants,
stops and departures over one week. To learn what a change does, you need two:
the service as it is, and the service with your change.

## Baseline and Comparison

- The **Baseline** is the reference: today's service, or the service you
  want to beat.
- The **Comparison** is the same service with a change you want to test, such
  as a new route, a higher frequency or a different stop pattern.

Baseline and Comparison are not settings on a Network. They are the two slots
of a [Result](../measurements-and-results/#save-a-result). You measure both
Networks, then put one Measurement in each slot. The Comparison is judged
against the Baseline: its changes are shown relative to it, and its
transport disadvantage is held to the Baseline's line.

For a fair comparison, measure both Networks the same way: the same From
geography, the same service day and time period, and the same method and
cutoff. TransitSketch lists what differs when you choose two Measurements.

## Make a Network

On the dashboard, under **Build**, then **Networks**, the **New network** line
offers three ways. They open **New Network**, which has a tab for each.

### From scratch

1. Choose **From scratch**.
2. Under **Network name**, give it a name (the placeholder is "Base Network").
3. Under **Week**, choose the Monday-to-Sunday week the Network stands for.
4. Choose **Create Network**.

The Network Editor opens on an empty map. The week gives each service day (a
weekday, Saturday, Sunday) a real date for timetables and Measurements. You can
move it later in the Network's settings.

### From a feed

Use this to start the Baseline from real service. You need a feed uploaded
under [Transit feeds](../starting-a-project/#add-a-transit-feed-optional).

1. Choose **From GTFS feed**.
2. Under **Transit feed**, choose an uploaded feed, or upload a new one.
3. Choose the services to include, and the **Week to import**: service is
   read from that Monday-to-Sunday week of the feed.
4. Name the Network, then choose **Create Network**.

TransitSketch reads the feed into routes, variants, stops and departures. You
see none of the GTFS internals, only the routes. The import takes a moment and
the Network Editor shows its progress.

To add another feed to a Network that already has routes, open the Network
Editor, choose the Network name in the breadcrumb, then **Add a GTFS feed…**.

### Duplicate a Network

Duplicate a Network to make a Comparison without touching the Baseline.

1. In the Network Editor, choose the Network name in the breadcrumb, then
   **Duplicate this network**. Or choose **Duplicate an existing network** on
   **New Network**.
2. Name the new Network. The suggested name adds "(copy)" to the original.
3. Choose **Duplicate**. A large Network can take up to a minute.

The new Network has the same stops, routes, variants and departures as the
original, and opens in the Network Editor. Editing one never changes the
other. Shared segments stay shared within the new Network.

Measurements and Results are not duplicated. They stay with the original.
Make new Measurements for the new Network.

:::caution[Screenshot: the Network Editor breadcrumb menu open, showing Duplicate this network and the other Network actions]
:::

:::caution[Screenshot: the Duplicate network dialog with the suggested name filled in]
:::

## Network settings

Each Network has its own week, service days and time periods. Open them from
**Settings** beside the Network on the dashboard, or **Network settings…** in
the breadcrumb menu. [Departures and service days](../departures-and-service-days/)
covers them.

## Archive a Network

To hide a Network you are done with, choose **Archive this network…** in the
breadcrumb menu. Its Measurements and Results stay, and you can bring it back
with **Unarchive**: on the dashboard, choose **Show archived**.

## Next

- [Sketching in the Network Editor](../sketching/)
