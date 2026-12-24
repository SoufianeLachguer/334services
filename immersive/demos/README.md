Seven demonstrations for the "Made for your trade" cards: a 3D menu, tables watched by cameras with alerts on the waiters' phone, a ticket office in the Adrar stadium, a house visited from its front door, a waiting room with numbered tickets (care), a container loaded in 3D (load) and a collection of gowns to turn (atelier).
Every picture is a photograph or a scan of something real: Soufix does not want drawn scenes here. One exception: the views from the seats of the Adrar stadium are calculated (adrar.py), because no 360-degree photographs of its stands exist; they were checked against a real photograph.
No code comes from DishAR, 360-tour (no licence) or StadiView (noncommercial licence); only the general idea was shared.
Build: `sh build.sh`. pano.js is the 360-degree photo viewer shared by estate.js and stadium.js (`<name>.webp`, then `<name>-8k.webp` on large screens, not for the stadium).

Sources
- Poly Haven, CC0. Menu: strawberry_chocolate_cake, carrot_cake, croissant, food_*, carved_wooden_plate, wooden_cutting_board, wooden_bowl_01, wooden_table_02, room bush_restaurant. House: lythwood_terrace (outside, same property as the lounge; the angles of its front door are in estate.js), lythwood_lounge, cayley_interior, relax_inn_seaview_suite, modern_bathroom. Stadium: qwantani_afternoon_puresky (light and sky), concrete_wall_008. Tables: garden = bush_restaurant.
- Flickr, CC BY 2.0, credit shown in each demo. Tables: hall (U.S. Army), cafe (Miguel Vieira), faces blurred in the files.
- OpenStreetMap (ODbL, credit shown): outline of the stands, track and pitch of the Adrar stadium. Wikimedia Commons, Cltjames, CC BY-SA 4.0: real.webp, advertising blurred; heights, aisles and exits were measured on it.
- 334 Atelier: six gowns of The Metropolitan Museum of Art, open access CC0, cut out from the museum's photographs; each links to its page.
- 334 Care: waiting room by CMRF Crumlin, Flickr, CC BY 2.0, logos blurred. Patients and times are imaginary.
- 334 Load: container walls, goods, plywood and freight_station, Poly Haven CC0, prepared by cargo.py. packing.js is an original algorithm (no overlap, every piece supported, weight limits); container sizes are typical ones.
- Starting ideas sent by Soufix, no code or picture copied: MedQueuePro (MIT), interactive-garment-starter (MIT, its pictures are AI generated), cbm-pack-optimizer (no licence).
- Titles: Funnel Display, SIL OFL (fonts/funnel-OFL.txt).
- Before adding a photograph: check the licence, blur faces, avoid clubs, players and brands.

Dishes (.glb, .usdz): put the models next to a bundled bake.js, then `node bake.cjs <url> ../../demos/restaurant`.
334 Tables: outlines and boxes in tables.js were placed by hand on each photograph; nothing is detected live. A real installation needs a detection model: YOLO (Ultralytics) is AGPL-3.0 or paid for commercial use, to settle before selling.

Adrar stadium: `python adrar.py OUT 3840 12 name=x,y,z` (Python with bpy 5) renders one seat in about 2 minutes on 4 cores. stadium.js uses the same curve: change both together. Rows, block numbers and seat colours are estimates; no official seating plan is published.
