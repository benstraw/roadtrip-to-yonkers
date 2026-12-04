# Research and verification notes

## What was checked

The source conversation was reviewed in full, including its route correction and proposed scenic itinerary. The hotel records establish the actual dates and cities. The shared chat’s rough 100-mile distances and previous closure statements were treated as research leads, not carried forward as verified facts.

Official NPS, state-park, forest, wildlife-refuge, BLM, tribal, museum, and destination-operator pages were consulted on **November 13, 2026**. Research covered approximately 600 URLs, including park overviews and linked pet, fee, accessibility, hours, and condition pages. Unavailable pages and incomplete text were not treated as permission or proof that a site is open.

Every encyclopedia entry links its sources. The [verification manifest](verification.json) records each entry’s stable ID, official overview URL, review status, supported visitor-note categories, and related days. `last_verified` means the review date, not that every possible field was confirmed or that December access is guaranteed.

## Information still requiring confirmation

- Exact December tour inventory, tickets, boarding availability, and event calendars were not booked or guaranteed.
- Some official sites blocked direct retrieval. Official search-index evidence was used for Newark Earthworks, the Tenement Museum, Palisades, and selected Route 66 / Franklin-area pages. Those entries identify that limitation; they are not quietly omitted.
- For places without reliable site-specific pet, fee, or step-free-access information, the entry explicitly says the detail is unconfirmed and links the operator. General state policy is labeled as general policy, not proof of access to every trail.
- Detailed road mileage and elapsed times have not been measured in a route-planning application. The daily ranges are planning estimates; recheck them with the chosen stops and entrances.
- Accessibility is described for the particular facility or viewpoint when supported. An accessible visitor center does not establish that a cave tour, staircase, dune, or gorge trail is accessible.
- Prices are visitor-planning information only. They have not been added to the separate project expense ledger or treated as committed spending.

## Content conventions for the future website

The content is plain Markdown with simple YAML-compatible front matter. Place metadata includes `id`, `title`, `states`, `type`, `route_relevance`, `related_days`, `last_verified`, `verification_scope`, `verification_status`, and `visit_status`. Day metadata includes its date, sequence number, route anchors, hotel, and whether it is a driving or base day.

Internal links are relative. Map links use named-place searches and require choosing the correct entrance. Geography and attraction-type indexes provide navigation without requiring a web framework or database. This version includes no website build or deployment.

The guide has no payment data, confirmation numbers, personal contact information, or estate-work narrative. The existing private reservation and expense notes remain separate and authoritative for those purposes.

## Maintenance

Recheck the closures in [travel notes](travel-notes.md) shortly before departure and again on the applicable morning. Update the entry’s review date and specific note when new official evidence changes the plan. Keep the source inventory and verification manifest synchronized if adding or renaming entries.

Run `python3 road-trip-guide/check-guide.py` from the repository root after editing. It checks the inventory, metadata, relative links, date/hotel sequence, Nashville nights, and known closure-related guardrails.

[Source inventory](source-inventory.md) · [Itinerary](itinerary.md)
