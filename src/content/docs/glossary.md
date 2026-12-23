---
title: Glossary
description: The words TransitSketch uses, what each means, and the words it avoids.
appVersion: "0.1"
---

The words TransitSketch uses in the app and in this manual. Each links to
where it is covered in full.

## Account
In the hosted beta, your sign-in: your email address and a one-time code
emailed to you each time. It is where you start and stop your TransitSketch.
See [Hosted beta](../hosted-beta/).

## Agency
An operator whose service is in a [GTFS file](#gtfs-file). One GTFS file can
hold several agencies.

## Align to roads
Moves every stop near a road onto it and redraws a Network's segments along
the [road network](#road-network), in one step you can undo. See
[Align to roads](../sketching/#align-to-roads).

## Area
One polygon in a [Geography](#geography), such as a census area or a hexagon.
Access is measured from or to its centre. TransitSketch does not say "zone".

## Baseline
The Measurement a [Result](#result) compares against: usually today's service.
Not a setting on a Network, but one of a Result's two slots. See
[Baseline and Comparison](../baseline-and-comparison/#baseline-and-comparison).

## Branch
A [variant](#variant) that shares another's path up to a stop, then goes its
own way: a short-turn, an express or a fork. See
[Branch a variant](../sketching/#branch-a-variant).

## Comparison
The Measurement a [Result](#result) judges against the [Baseline](#baseline):
usually the service with your change.

## Cutoff
The travel time a Measurement counts within, such as 30 minutes. A
Measurement can have several. See [Methodology](../methodology/#within-a-travel-time-cutoff).

## Decay
A way of measuring where nearer opportunities count more than farther ones,
set by a curve and a half-weight time. See [Decay](../methodology/#decay).

## Departure
A time a vehicle leaves a variant's first stop. Departures are the schedule:
TransitSketch works out every other stop time from them. See
[Departures and service days](../departures-and-service-days/).

## Duplicate
Make a new, independent copy of a Network or a Measurement. Editing either
never changes the other.

## Facilitator
In the hosted beta, the TransitSketch team member who set up your Account and
looks after your TransitSketch.

## Feedback
A problem, idea or question you send from inside hosted TransitSketch with
**Send feedback**. See [Send feedback](../hosted-beta/#send-feedback).

## From
The [Geography](#geography) a Measurement starts from: where trips begin,
usually where people live.

## Geography
A set of [areas](#area) or [points](#point) from one source: census areas,
population hexagons, jobs, places from OpenStreetMap, or your own file. It
carries [land uses](#land-use). TransitSketch does not say "layer". See
[Geographies and land uses](../geographies-and-land-uses/).

## GTFS feed
A source of GTFS files at one address, updated over time, such as an agency's
published timetable. Downloading it adds a [GTFS file](#gtfs-file).

## GTFS file
One GTFS `.zip` in a project, uploaded or downloaded from a
[GTFS feed](#gtfs-feed). It never changes once added. A Network can start from
one. See [Add GTFS files](../starting-a-project/#add-gtfs-files-optional).

## Headway
The minutes between departures. Setting one writes evenly spaced departures;
TransitSketch never stores a headway on its own. See
[Set a headway](../departures-and-service-days/#set-a-headway).

## Land use
One value on each area or point of a [Geography](#geography), such as
population or jobs. A Measurement counts a land use at its [To](#to) end. One
with no value counts each area or point as 1; on one with a value, an area or
point with none is left out. See
[Geographies and land uses](../geographies-and-land-uses/).

## Measurement
Access from one [Geography](#geography) to one [land use](#land-use), on one
[Network](#network) in one time period, with one method. It is fixed once
made: a change makes a new Measurement. See
[Measurements and Results](../measurements-and-results/).

## Network
One version of a project's transit service: its routes, variants, stops and
departures over one week. TransitSketch does not say "scenario". See
[The Baseline and Comparison Networks](../baseline-and-comparison/).

## Network Editor
The page where one Network is drawn and given service. Buttons that open it
say **Sketch**, and its breadcrumb reads "Sketching: *Network name*". See
[Sketching in the Network Editor](../sketching/).

## Opportunities
What a [To](#to) land use counts: jobs, grocery stores, people.

## Percentile
Which of a trip's travel times across the time period a Measurement keeps. 50,
the default, is the median. See [Percentile](../methodology/#percentile).

## Point
One place in a [Geography](#geography) that has no area, such as a grocery
store.

## Population
A [land use](#land-use) that counts people on a Measurement's From Geography,
such as "Everyone" or "Low-income". A Result uses it to weight access and
equity measures. See [Population weighting](../methodology/#population-weighting).

## Project
One place: a study area and its road network, with the GTFS files, Networks,
Geographies, Land uses, Measurements and Results made for it. Each project is
one `.sketch` file. See [Starting a project](../starting-a-project/).

## Result
A named, saved view of one Measurement, or of two compared as a
[Baseline](#baseline) and a [Comparison](#comparison). See
[Save a Result](../measurements-and-results/#save-a-result).

## Road network
The streets from OpenStreetMap inside the study area. Routes follow it, and
Measurements use it for walking to and from stops. See
[Build the road network](../starting-a-project/#build-the-road-network).

## Route
What riders see as one line, such as "Route 7". It has one or more
[variants](#variant).

## Segment
The line between two consecutive stops of a variant. Variants can share
segments.

## Segment speed
A variant's average speed between two stops, not counting dwell, for a time
period. Shown when routes are coloured by **Speed**.

## Service day
A set of weekdays that run alike within a Network's week: by default
**Weekday**, **Saturday** and **Sunday**. See
[Service days and time periods](../departures-and-service-days/#service-days-and-time-periods).

## Session
In the hosted beta, one sitting: from starting TransitSketch to it shutting
down. See [The Session banner](../hosted-beta/#the-session-banner).

## Stop
A place where the vehicle stops. Compare [waypoint](#waypoint).

## Study area
The area a project covers, drawn as a polygon. Stops go inside it, and it is
locked once the project has a Network. See
[Draw the study area](../starting-a-project/#draw-the-study-area).

## Time to reach
A Measurement method: the minutes until the opportunities reached add up to
*N*. With a land use that has a value, *N* is an amount of it ("time to reach
1,000 jobs"); with one that counts each place as 1, it is the *N*th closest
place. See [Methodology](../methodology/#time-to-reach).

## Time period
A window within a service day, such as **AM Peak** (6:00 to 9:00). A
Measurement averages over one.

## To
The [land use](#land-use) a Measurement counts at the far end of each trip.

## Transport disadvantage
Having access below a minimum line set on the Baseline, by default the access
of the lowest-access quarter of a population. A Result shows how many people
are below it and how far. See
[Transport disadvantage](../methodology/#transport-disadvantage).

## Travel times
The trip times between every From and To place on a Network, which a
Measurement is computed from. TransitSketch builds them with the R5 routing
engine. See [Travel times](../methodology/#travel-times).

## Travel-time factor
A multiplier for a time period that slows or speeds up the stop-to-stop times
of buses and trolleybuses, such as 1.25 for a quarter longer. See
[Change travel times](../departures-and-service-days/#change-travel-times).

## Variant
One version of a route's path and stops, such as each direction or a branch.
TransitSketch does not say "pattern". See [Variants](../sketching/#variants).

## Waypoint
A bend in a line that is not a stop. It shapes the path without adding a
stop. See [Waypoints and stops](../sketching/#waypoints-and-stops).

## Week
The Monday-to-Sunday week a Network stands for. It gives each service day a
real date. See [Network settings](../departures-and-service-days/#network-settings).
