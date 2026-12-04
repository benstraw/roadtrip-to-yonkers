# Source inventory and coverage

Source: [shared road-trip planning conversation](https://chatgpt.com/share/6af79085-41fc-83e8-924e-40d0990a7aa7), read November 13, 2026. It begins with an assumed Kentucky/Ohio route, then corrects to I-40 / I-81 after reviewing hotel pins. Confirmed reservations in this repository supersede inferred hotel names, Memphis-area labels, and the earlier NYC endpoint.

**Coverage: 208 unique entries.** The 170 attraction/road table rows in the original chat reconcile to 174 entries after splitting combined rows and consolidating duplicate mentions. Another 34 entries cover narrative stops and separately visitable details. The machine-readable [source coverage record](source-coverage.json) preserves the exact source table labels and their target IDs. Duplicate mentions are consolidated; combined attractions are split when independently visitable. The table is the inventory-to-entry reconciliation, not a promise that every place fits the booked journey. Highway exits and transit-only cities are context rather than encyclopedia entries.

Source-name normalization:

- “Toltec Mounds” → Plum Bayou Mounds Archeological State Park.
- “Coconino and Kaibab” → separate forest entries.
- “Ozark–St. Francis and Ouachita” → separate forest entries.
- “John Bryan / Clifton Gorge,” “Laurel Ridge / Laurel Hill,” “Harriman / Bear Mountain,” and “Statue of Liberty / Ellis Island” → separate entries.
- “Petrified Forest / Painted Desert” → separate park and overlook entries, with Blue Mesa linked separately.
- “Providence Mountains / Mitchell Caverns” and “Hot Springs / Bathhouse Row” → separate parent and attraction entries.
- Kelso Depot, the Double Arch Bridge, and Gatlinburg Trail provide specific context for source-route and dog/access decisions. No new itinerary dates are inferred from them.

| Source place / normalized entry | Entry ID | Route treatment |
| --- | --- | --- |
| [Santa Monica Mountains National Recreation Area](places/santa-monica-mountains-national-recreation-area.md) | `santa-monica-mountains-national-recreation-area` | departure-area |
| [San Gabriel Mountains National Monument](places/san-gabriel-mountains-national-monument.md) | `san-gabriel-mountains-national-monument` | departure-area |
| [Mormon Rocks](places/mormon-rocks.md) | `mormon-rocks` | on-route |
| [Afton Canyon Natural Area](places/afton-canyon-natural-area.md) | `afton-canyon-natural-area` | major-detour |
| [Mojave National Preserve](places/mojave-national-preserve.md) | `mojave-national-preserve` | on-route |
| [Mojave Trails National Monument](places/mojave-trails-national-monument.md) | `mojave-trails-national-monument` | on-route |
| [Providence Mountains State Recreation Area](places/providence-mountains-state-recreation-area.md) | `providence-mountains-state-recreation-area` | major-detour |
| [Mitchell Caverns](places/mitchell-caverns.md) | `mitchell-caverns` | major-detour |
| [Castle Mountains National Monument](places/castle-mountains-national-monument.md) | `castle-mountains-national-monument` | major-detour |
| [Havasu National Wildlife Refuge](places/havasu-national-wildlife-refuge.md) | `havasu-national-wildlife-refuge` | on-route |
| [Lake Mead National Recreation Area — Temple Bar](places/lake-mead-national-recreation-area-temple-bar.md) | `lake-mead-national-recreation-area-temple-bar` | major-detour |
| [Grand Canyon National Park — South Rim](places/grand-canyon-national-park-south-rim.md) | `grand-canyon-national-park-south-rim` | major-detour |
| [Walnut Canyon National Monument](places/walnut-canyon-national-monument.md) | `walnut-canyon-national-monument` | on-route |
| [Sunset Crater Volcano National Monument](places/sunset-crater-volcano-national-monument.md) | `sunset-crater-volcano-national-monument` | on-route |
| [Wupatki National Monument](places/wupatki-national-monument.md) | `wupatki-national-monument` | major-detour |
| [Petrified Forest National Park](places/petrified-forest-national-park.md) | `petrified-forest-national-park` | on-route |
| [Painted Desert overlooks](places/painted-desert-overlooks.md) | `painted-desert-overlooks` | on-route |
| [Blue Mesa](places/blue-mesa.md) | `blue-mesa` | on-route |
| [Montezuma Castle National Monument](places/montezuma-castle-national-monument.md) | `montezuma-castle-national-monument` | major-detour |
| [Montezuma Well](places/montezuma-well.md) | `montezuma-well` | major-detour |
| [Tuzigoot National Monument](places/tuzigoot-national-monument.md) | `tuzigoot-national-monument` | major-detour |
| [Agua Fria National Monument](places/agua-fria-national-monument.md) | `agua-fria-national-monument` | major-detour |
| [Slide Rock State Park](places/slide-rock-state-park.md) | `slide-rock-state-park` | major-detour |
| [Red Rock State Park](places/red-rock-state-park.md) | `red-rock-state-park` | major-detour |
| [Dead Horse Ranch State Park](places/dead-horse-ranch-state-park.md) | `dead-horse-ranch-state-park` | major-detour |
| [Coconino National Forest](places/coconino-national-forest.md) | `coconino-national-forest` | on-route |
| [Kaibab National Forest](places/kaibab-national-forest.md) | `kaibab-national-forest` | on-route |
| [Red Rock Park, Gallup](places/red-rock-park-gallup.md) | `red-rock-park-gallup` | on-route |
| [El Morro National Monument](places/el-morro-national-monument.md) | `el-morro-national-monument` | major-detour |
| [El Malpais National Monument](places/el-malpais-national-monument.md) | `el-malpais-national-monument` | on-route |
| [Sandstone Bluffs Overlook](places/sandstone-bluffs-overlook.md) | `sandstone-bluffs-overlook` | on-route |
| [El Malpais National Conservation Area](places/el-malpais-national-conservation-area.md) | `el-malpais-national-conservation-area` | on-route |
| [La Ventana Natural Arch](places/la-ventana-natural-arch.md) | `la-ventana-natural-arch` | on-route |
| [Chaco Culture National Historical Park](places/chaco-culture-national-historical-park.md) | `chaco-culture-national-historical-park` | major-detour |
| [Petroglyph National Monument](places/petroglyph-national-monument.md) | `petroglyph-national-monument` | on-route |
| [Sandia Mountain Wilderness](places/sandia-mountain-wilderness.md) | `sandia-mountain-wilderness` | major-detour |
| [Cibola National Forest](places/cibola-national-forest.md) | `cibola-national-forest` | on-route |
| [Kasha-Katuwe Tent Rocks National Monument](places/kasha-katuwe-tent-rocks-national-monument.md) | `kasha-katuwe-tent-rocks-national-monument` | major-detour |
| [Valles Caldera National Preserve](places/valles-caldera-national-preserve.md) | `valles-caldera-national-preserve` | major-detour |
| [Pecos National Historical Park](places/pecos-national-historical-park.md) | `pecos-national-historical-park` | major-detour |
| [Salinas Pueblo Missions National Monument](places/salinas-pueblo-missions-national-monument.md) | `salinas-pueblo-missions-national-monument` | major-detour |
| [Fort Union National Monument](places/fort-union-national-monument.md) | `fort-union-national-monument` | major-detour |
| [Bluewater Lake State Park](places/bluewater-lake-state-park.md) | `bluewater-lake-state-park` | on-route |
| [Villanueva State Park](places/villanueva-state-park.md) | `villanueva-state-park` | major-detour |
| [Santa Rosa Lake State Park](places/santa-rosa-lake-state-park.md) | `santa-rosa-lake-state-park` | on-route |
| [Conchas Lake State Park](places/conchas-lake-state-park.md) | `conchas-lake-state-park` | major-detour |
| [Palo Duro Canyon State Park](places/palo-duro-canyon-state-park.md) | `palo-duro-canyon-state-park` | on-route |
| [Caprock Canyons State Park and Trailway](places/caprock-canyons-state-park-and-trailway.md) | `caprock-canyons-state-park-and-trailway` | major-detour |
| [Alibates Flint Quarries National Monument](places/alibates-flint-quarries-national-monument.md) | `alibates-flint-quarries-national-monument` | major-detour |
| [Lake Meredith National Recreation Area](places/lake-meredith-national-recreation-area.md) | `lake-meredith-national-recreation-area` | major-detour |
| [Buffalo Lake National Wildlife Refuge](places/buffalo-lake-national-wildlife-refuge.md) | `buffalo-lake-national-wildlife-refuge` | major-detour |
| [Washita Battlefield National Historic Site](places/washita-battlefield-national-historic-site.md) | `washita-battlefield-national-historic-site` | major-detour |
| [Oklahoma City National Memorial and Museum](places/oklahoma-city-national-memorial-and-museum.md) | `oklahoma-city-national-memorial-and-museum` | on-route |
| [Chickasaw National Recreation Area](places/chickasaw-national-recreation-area.md) | `chickasaw-national-recreation-area` | major-detour |
| [Wichita Mountains National Wildlife Refuge](places/wichita-mountains-national-wildlife-refuge.md) | `wichita-mountains-national-wildlife-refuge` | major-detour |
| [Great Plains State Park](places/great-plains-state-park.md) | `great-plains-state-park` | major-detour |
| [Roman Nose State Park](places/roman-nose-state-park.md) | `roman-nose-state-park` | major-detour |
| [Red Rock Canyon Adventure Park](places/red-rock-canyon-adventure-park.md) | `red-rock-canyon-adventure-park` | on-route |
| [Lake Eufaula State Park](places/lake-eufaula-state-park.md) | `lake-eufaula-state-park` | on-route |
| [Robbers Cave State Park](places/robbers-cave-state-park.md) | `robbers-cave-state-park` | major-detour |
| [Sequoyah National Wildlife Refuge](places/sequoyah-national-wildlife-refuge.md) | `sequoyah-national-wildlife-refuge` | on-route |
| [Spiro Mounds Archaeological Center](places/spiro-mounds-archaeological-center.md) | `spiro-mounds-archaeological-center` | major-detour |
| [Fort Smith National Historic Site](places/fort-smith-national-historic-site.md) | `fort-smith-national-historic-site` | on-route |
| [Hot Springs National Park](places/hot-springs-national-park.md) | `hot-springs-national-park` | major-detour |
| [Little Rock Central High School National Historic Site](places/little-rock-central-high-school-national-historic-site.md) | `little-rock-central-high-school-national-historic-site` | on-route |
| [Arkansas Post National Memorial](places/arkansas-post-national-memorial.md) | `arkansas-post-national-memorial` | major-detour |
| [Buffalo National River](places/buffalo-national-river.md) | `buffalo-national-river` | major-detour |
| [Petit Jean State Park](places/petit-jean-state-park.md) | `petit-jean-state-park` | on-route |
| [Cedar Falls, Petit Jean](places/cedar-falls-petit-jean.md) | `cedar-falls-petit-jean` | on-route |
| [Mount Nebo State Park](places/mount-nebo-state-park.md) | `mount-nebo-state-park` | on-route |
| [Mount Magazine State Park](places/mount-magazine-state-park.md) | `mount-magazine-state-park` | major-detour |
| [Devil’s Den State Park](places/devils-den-state-park.md) | `devils-den-state-park` | major-detour |
| [Lake Ouachita State Park](places/lake-ouachita-state-park.md) | `lake-ouachita-state-park` | major-detour |
| [Pinnacle Mountain State Park](places/pinnacle-mountain-state-park.md) | `pinnacle-mountain-state-park` | major-detour |
| [Plum Bayou Mounds Archeological State Park](places/plum-bayou-mounds-archeological-state-park.md) | `plum-bayou-mounds-archeological-state-park` | major-detour |
| [Village Creek State Park](places/village-creek-state-park.md) | `village-creek-state-park` | on-route |
| [Ozark–St. Francis National Forests](places/ozarkst-francis-national-forests.md) | `ozarkst-francis-national-forests` | major-detour |
| [Ouachita National Forest](places/ouachita-national-forest.md) | `ouachita-national-forest` | major-detour |
| [Shiloh National Military Park](places/shiloh-national-military-park.md) | `shiloh-national-military-park` | major-detour |
| [Corinth Civil War Interpretive Center](places/corinth-civil-war-interpretive-center.md) | `corinth-civil-war-interpretive-center` | major-detour |
| [Fort Donelson National Battlefield](places/fort-donelson-national-battlefield.md) | `fort-donelson-national-battlefield` | nashville-day-trip |
| [Stones River National Battlefield](places/stones-river-national-battlefield.md) | `stones-river-national-battlefield` | nashville-day-trip |
| [Natchez Trace Parkway](places/natchez-trace-parkway.md) | `natchez-trace-parkway` | nashville-day-trip |
| [Natchez Trace National Scenic Trail](places/natchez-trace-national-scenic-trail.md) | `natchez-trace-national-scenic-trail` | nashville-day-trip |
| [Meeman-Shelby Forest State Park](places/meeman-shelby-forest-state-park.md) | `meeman-shelby-forest-state-park` | major-detour |
| [Reelfoot Lake State Park](places/reelfoot-lake-state-park.md) | `reelfoot-lake-state-park` | major-detour |
| [Pinson Mounds State Archaeological Park](places/pinson-mounds-state-archaeological-park.md) | `pinson-mounds-state-archaeological-park` | on-route |
| [Natchez Trace State Park](places/natchez-trace-state-park.md) | `natchez-trace-state-park` | on-route |
| [Pickwick Landing State Park](places/pickwick-landing-state-park.md) | `pickwick-landing-state-park` | major-detour |
| [Paris Landing State Park](places/paris-landing-state-park.md) | `paris-landing-state-park` | major-detour |
| [Land Between the Lakes National Recreation Area](places/land-between-the-lakes-national-recreation-area.md) | `land-between-the-lakes-national-recreation-area` | major-detour |
| [Harpeth River State Park](places/harpeth-river-state-park.md) | `harpeth-river-state-park` | nashville-day-trip |
| [Radnor Lake State Park](places/radnor-lake-state-park.md) | `radnor-lake-state-park` | nashville-day-trip |
| [Long Hunter State Park](places/long-hunter-state-park.md) | `long-hunter-state-park` | nashville-day-trip |
| [Mammoth Cave National Park](places/mammoth-cave-national-park.md) | `mammoth-cave-national-park` | nashville-day-trip |
| [Abraham Lincoln Birthplace National Historical Park](places/abraham-lincoln-birthplace-national-historical-park.md) | `abraham-lincoln-birthplace-national-historical-park` | alternate-route |
| [Camp Nelson National Monument](places/camp-nelson-national-monument.md) | `camp-nelson-national-monument` | alternate-route |
| [Lincoln Boyhood National Memorial](places/lincoln-boyhood-national-memorial.md) | `lincoln-boyhood-national-memorial` | alternate-route |
| [My Old Kentucky Home State Park](places/my-old-kentucky-home-state-park.md) | `my-old-kentucky-home-state-park` | alternate-route |
| [Bernheim Forest and Arboretum](places/bernheim-forest-and-arboretum.md) | `bernheim-forest-and-arboretum` | alternate-route |
| [Falls of the Ohio State Park](places/falls-of-the-ohio-state-park.md) | `falls-of-the-ohio-state-park` | alternate-route |
| [Clifty Falls State Park](places/clifty-falls-state-park.md) | `clifty-falls-state-park` | alternate-route |
| [Big Bone Lick State Historic Site](places/big-bone-lick-state-historic-site.md) | `big-bone-lick-state-historic-site` | alternate-route |
| [General Butler State Resort Park](places/general-butler-state-resort-park.md) | `general-butler-state-resort-park` | alternate-route |
| [William Howard Taft National Historic Site](places/william-howard-taft-national-historic-site.md) | `william-howard-taft-national-historic-site` | alternate-route |
| [Dayton Aviation Heritage National Historical Park](places/dayton-aviation-heritage-national-historical-park.md) | `dayton-aviation-heritage-national-historical-park` | alternate-route |
| [Charles Young Buffalo Soldiers National Monument](places/charles-young-buffalo-soldiers-national-monument.md) | `charles-young-buffalo-soldiers-national-monument` | alternate-route |
| [Hopewell Culture National Historical Park](places/hopewell-culture-national-historical-park.md) | `hopewell-culture-national-historical-park` | alternate-route |
| [Hopewell Ceremonial Earthworks — Newark](places/hopewell-ceremonial-earthworks-newark.md) | `hopewell-ceremonial-earthworks-newark` | alternate-route |
| [Hocking Hills State Park](places/hocking-hills-state-park.md) | `hocking-hills-state-park` | alternate-route |
| [John Bryan State Park](places/john-bryan-state-park.md) | `john-bryan-state-park` | alternate-route |
| [Clifton Gorge State Nature Preserve](places/clifton-gorge-state-nature-preserve.md) | `clifton-gorge-state-nature-preserve` | alternate-route |
| [Caesar Creek State Park](places/caesar-creek-state-park.md) | `caesar-creek-state-park` | alternate-route |
| [Salt Fork State Park](places/salt-fork-state-park.md) | `salt-fork-state-park` | alternate-route |
| [The Wilds](places/the-wilds.md) | `the-wilds` | alternate-route |
| [Blackhand Gorge State Nature Preserve](places/blackhand-gorge-state-nature-preserve.md) | `blackhand-gorge-state-nature-preserve` | alternate-route |
| [Wayne National Forest](places/wayne-national-forest.md) | `wayne-national-forest` | alternate-route |
| [Friendship Hill National Historic Site](places/friendship-hill-national-historic-site.md) | `friendship-hill-national-historic-site` | alternate-route |
| [Fort Necessity National Battlefield](places/fort-necessity-national-battlefield.md) | `fort-necessity-national-battlefield` | alternate-route |
| [Flight 93 National Memorial](places/flight-93-national-memorial.md) | `flight-93-national-memorial` | alternate-route |
| [Johnstown Flood National Memorial](places/johnstown-flood-national-memorial.md) | `johnstown-flood-national-memorial` | alternate-route |
| [Allegheny Portage Railroad National Historic Site](places/allegheny-portage-railroad-national-historic-site.md) | `allegheny-portage-railroad-national-historic-site` | alternate-route |
| [Gettysburg National Military Park](places/gettysburg-national-military-park.md) | `gettysburg-national-military-park` | on-route |
| [Eisenhower National Historic Site](places/eisenhower-national-historic-site.md) | `eisenhower-national-historic-site` | major-detour |
| [Steamtown National Historic Site](places/steamtown-national-historic-site.md) | `steamtown-national-historic-site` | major-detour |
| [Hopewell Furnace National Historic Site](places/hopewell-furnace-national-historic-site.md) | `hopewell-furnace-national-historic-site` | major-detour |
| [Valley Forge National Historical Park](places/valley-forge-national-historical-park.md) | `valley-forge-national-historical-park` | philly-outing |
| [Independence National Historical Park](places/independence-national-historical-park.md) | `independence-national-historical-park` | philly-outing |
| [Independence Hall](places/independence-hall.md) | `independence-hall` | philly-outing |
| [Liberty Bell Center](places/liberty-bell-center.md) | `liberty-bell-center` | philly-outing |
| [Edgar Allan Poe National Historic Site](places/edgar-allan-poe-national-historic-site.md) | `edgar-allan-poe-national-historic-site` | philly-outing |
| [Thaddeus Kosciuszko National Memorial](places/thaddeus-kosciuszko-national-memorial.md) | `thaddeus-kosciuszko-national-memorial` | philly-outing |
| [Delaware Water Gap National Recreation Area](places/delaware-water-gap-national-recreation-area.md) | `delaware-water-gap-national-recreation-area` | major-detour |
| [Upper Delaware Scenic and Recreational River](places/upper-delaware-scenic-and-recreational-river.md) | `upper-delaware-scenic-and-recreational-river` | ny-outing |
| [Antietam National Battlefield](places/antietam-national-battlefield.md) | `antietam-national-battlefield` | major-detour |
| [Harpers Ferry National Historical Park](places/harpers-ferry-national-historical-park.md) | `harpers-ferry-national-historical-park` | major-detour |
| [Chesapeake and Ohio Canal National Historical Park](places/chesapeake-and-ohio-canal-national-historical-park.md) | `chesapeake-and-ohio-canal-national-historical-park` | on-route |
| [Catoctin Mountain Park](places/catoctin-mountain-park.md) | `catoctin-mountain-park` | major-detour |
| [Monocacy National Battlefield](places/monocacy-national-battlefield.md) | `monocacy-national-battlefield` | major-detour |
| [Ohiopyle State Park](places/ohiopyle-state-park.md) | `ohiopyle-state-park` | alternate-route |
| [Laurel Ridge State Park](places/laurel-ridge-state-park.md) | `laurel-ridge-state-park` | alternate-route |
| [Laurel Hill State Park](places/laurel-hill-state-park.md) | `laurel-hill-state-park` | alternate-route |
| [Ricketts Glen State Park](places/ricketts-glen-state-park.md) | `ricketts-glen-state-park` | major-detour |
| [Hickory Run State Park](places/hickory-run-state-park.md) | `hickory-run-state-park` | major-detour |
| [Lehigh Gorge State Park](places/lehigh-gorge-state-park.md) | `lehigh-gorge-state-park` | major-detour |
| [Morristown National Historical Park](places/morristown-national-historical-park.md) | `morristown-national-historical-park` | on-route |
| [Thomas Edison National Historical Park](places/thomas-edison-national-historical-park.md) | `thomas-edison-national-historical-park` | major-detour |
| [Paterson Great Falls National Historical Park](places/paterson-great-falls-national-historical-park.md) | `paterson-great-falls-national-historical-park` | on-route |
| [Gateway National Recreation Area](places/gateway-national-recreation-area.md) | `gateway-national-recreation-area` | ny-outing |
| [Statue of Liberty National Monument](places/statue-of-liberty-national-monument.md) | `statue-of-liberty-national-monument` | ny-outing |
| [Ellis Island](places/ellis-island.md) | `ellis-island` | ny-outing |
| [Castle Clinton National Monument](places/castle-clinton-national-monument.md) | `castle-clinton-national-monument` | ny-outing |
| [Governors Island National Monument](places/governors-island-national-monument.md) | `governors-island-national-monument` | ny-outing |
| [Federal Hall National Memorial](places/federal-hall-national-memorial.md) | `federal-hall-national-memorial` | ny-outing |
| [African Burial Ground National Monument](places/african-burial-ground-national-monument.md) | `african-burial-ground-national-monument` | ny-outing |
| [Stonewall National Monument](places/stonewall-national-monument.md) | `stonewall-national-monument` | ny-outing |
| [Theodore Roosevelt Birthplace National Historic Site](places/theodore-roosevelt-birthplace-national-historic-site.md) | `theodore-roosevelt-birthplace-national-historic-site` | ny-outing |
| [General Grant National Memorial](places/general-grant-national-memorial.md) | `general-grant-national-memorial` | ny-outing |
| [Hamilton Grange National Memorial](places/hamilton-grange-national-memorial.md) | `hamilton-grange-national-memorial` | ny-outing |
| [Lower East Side Tenement Museum](places/lower-east-side-tenement-museum.md) | `lower-east-side-tenement-museum` | ny-outing |
| [Saint Paul’s Church National Historic Site](places/saint-pauls-church-national-historic-site.md) | `saint-pauls-church-national-historic-site` | ny-outing |
| [Delaware and Raritan Canal State Park](places/delaware-and-raritan-canal-state-park.md) | `delaware-and-raritan-canal-state-park` | major-detour |
| [Liberty State Park](places/liberty-state-park.md) | `liberty-state-park` | ny-outing |
| [Palisades Interstate Park](places/palisades-interstate-park.md) | `palisades-interstate-park` | ny-outing |
| [Harriman State Park](places/harriman-state-park.md) | `harriman-state-park` | ny-outing |
| [Bear Mountain State Park](places/bear-mountain-state-park.md) | `bear-mountain-state-park` | ny-outing |
| [Minnewaska State Park Preserve](places/minnewaska-state-park-preserve.md) | `minnewaska-state-park-preserve` | ny-outing |
| [Historic Route 66](places/historic-route-66.md) | `historic-route-66` | on-route |
| [Arizona Historic Route 66 — Kingman to Seligman](places/arizona-historic-route-66-kingman-to-seligman.md) | `arizona-historic-route-66-kingman-to-seligman` | on-route |
| [Sunset Crater–Wupatki Loop Road](places/sunset-craterwupatki-loop-road.md) | `sunset-craterwupatki-loop-road` | major-detour |
| [Oak Creek Canyon Scenic Road — AZ-89A](places/oak-creek-canyon-scenic-road-az-89a.md) | `oak-creek-canyon-scenic-road-az-89a` | major-detour |
| [Jemez Mountain Trail National Scenic Byway](places/jemez-mountain-trail-national-scenic-byway.md) | `jemez-mountain-trail-national-scenic-byway` | major-detour |
| [Santa Fe Trail National Historic Trail](places/santa-fe-trail-national-historic-trail.md) | `santa-fe-trail-national-historic-trail` | major-detour |
| [El Camino Real de Tierra Adentro National Historic Trail](places/el-camino-real-de-tierra-adentro-national-historic-trail.md) | `el-camino-real-de-tierra-adentro-national-historic-trail` | major-detour |
| [Talimena National Scenic Byway](places/talimena-national-scenic-byway.md) | `talimena-national-scenic-byway` | major-detour |
| [Great River Road](places/great-river-road.md) | `great-river-road` | on-route |
| [Trail of Tears National Historic Trail](places/trail-of-tears-national-historic-trail.md) | `trail-of-tears-national-historic-trail` | on-route |
| [Lewis and Clark National Historic Trail](places/lewis-and-clark-national-historic-trail.md) | `lewis-and-clark-national-historic-trail` | alternate-route |
| [Historic National Road — US-40](places/historic-national-road-us-40.md) | `historic-national-road-us-40` | alternate-route |
| [Appalachian National Scenic Trail](places/appalachian-national-scenic-trail.md) | `appalachian-national-scenic-trail` | on-route |
| [Cuyahoga Valley National Park](places/cuyahoga-valley-national-park.md) | `cuyahoga-valley-national-park` | alternate-route |
| [Great Smoky Mountains National Park](places/great-smoky-mountains-national-park.md) | `great-smoky-mountains-national-park` | major-detour |
| [Shenandoah National Park](places/shenandoah-national-park.md) | `shenandoah-national-park` | major-detour |
| [New River Gorge National Park and Preserve](places/new-river-gorge-national-park-and-preserve.md) | `new-river-gorge-national-park-and-preserve` | alternate-route |
| [Kelbaker Road scenic drive](places/kelbaker-road-scenic-drive.md) | `kelbaker-road-scenic-drive` | on-route |
| [Kelso Dunes](places/kelso-dunes.md) | `kelso-dunes` | on-route |
| [Kelso Depot](places/kelso-depot.md) | `kelso-depot` | on-route |
| [Route 66 — Santa Rosa and Tucumcari](places/route-66-santa-rosa-and-tucumcari.md) | `route-66-santa-rosa-and-tucumcari` | on-route |
| [Garrison Creek](places/garrison-creek.md) | `garrison-creek` | nashville-day-trip |
| [Leiper’s Fork](places/leipers-fork.md) | `leipers-fork` | nashville-day-trip |
| [Burgess Falls State Park](places/burgess-falls-state-park.md) | `burgess-falls-state-park` | on-route |
| [Townsend](places/townsend.md) | `townsend` | major-detour |
| [Little River Road](places/little-river-road.md) | `little-river-road` | major-detour |
| [Sugarlands Visitor Center](places/sugarlands-visitor-center.md) | `sugarlands-visitor-center` | major-detour |
| [Gatlinburg](places/gatlinburg.md) | `gatlinburg` | major-detour |
| [Cades Cove](places/cades-cove.md) | `cades-cove` | major-detour |
| [Natural Bridge State Park](places/natural-bridge-state-park.md) | `natural-bridge-state-park` | on-route |
| [US-11 — Shenandoah Valley](places/us-11-shenandoah-valley.md) | `us-11-shenandoah-valley` | on-route |
| [Skyline Drive — Thornton Gap to Front Royal](places/skyline-drive-thornton-gap-to-front-royal.md) | `skyline-drive-thornton-gap-to-front-royal` | major-detour |
| [Double Arch Bridge](places/double-arch-bridge.md) | `double-arch-bridge` | nashville-day-trip |
| [Gatlinburg Trail](places/gatlinburg-trail.md) | `gatlinburg-trail` | major-detour |
| [Bathhouse Row](places/bathhouse-row.md) | `bathhouse-row` | major-detour |
| [Hackberry](places/hackberry.md) | `hackberry` | on-route |
| [Peach Springs](places/peach-springs.md) | `peach-springs` | on-route |
| [Seligman](places/seligman.md) | `seligman` | on-route |
| [Santa Rosa](places/santa-rosa.md) | `santa-rosa` | on-route |
| [Tucumcari](places/tucumcari.md) | `tucumcari` | on-route |
| [Franklin](places/franklin.md) | `franklin` | nashville-day-trip |

Every entry links to an appropriate day, destination-outing index, or the alternate-route library. Initial 100-mile estimates are not reused as measured detours; daily estimates are labeled planning ranges.
