Ten demonstrations for the "Made for your trade" cards: a 3D menu, tables watched by cameras with alerts on the waiters' phone, a ticket office in the Adrar stadium, a house visited from its front door, a clinic waiting room with a WhatsApp assistant (care), eleven trucks between Morocco, Spain and France (route), a day in a hotel (stay), a contract explained (clause), a container loaded in 3D (load) and a collection of gowns to turn (atelier).
Every picture is a photograph or a scan of something real: Soufix does not want drawn scenes here. One exception: the views from the seats of the Adrar stadium are calculated (adrar.py), because no 360-degree photographs of its stands exist; they were checked against a real photograph.
No code comes from DishAR, 360-tour (no licence) or StadiView (noncommercial licence); only the general idea was shared.
Build: `sh build.sh`. pano.js is the 360-degree photo viewer shared by estate.js and stadium.js (`<name>.webp`, then `<name>-8k.webp` on large screens, not for the stadium).

Sources
- Poly Haven, CC0. Menu: strawberry_chocolate_cake, carrot_cake, croissant, food_*, carved_wooden_plate, wooden_cutting_board, wooden_bowl_01, wooden_table_02, room bush_restaurant. House: lythwood_terrace (outside, same property as the lounge; the angles of its front door are in estate.js), lythwood_lounge, cayley_interior, relax_inn_seaview_suite, modern_bathroom. Stadium: qwantani_afternoon_puresky (light and sky), concrete_wall_008. Tables: garden = bush_restaurant.
- Flickr, CC BY 2.0, credit shown in each demo. Tables: hall (U.S. Army), cafe (Miguel Vieira), faces blurred in the files.
- OpenStreetMap (ODbL, credit shown): outline of the stands, track and pitch of the Adrar stadium. Wikimedia Commons, Cltjames, CC BY-SA 4.0: real.webp, advertising blurred; heights, aisles and exits were measured on it.
- 334 Atelier: six gowns of The Metropolitan Museum of Art, open access CC0, cut out from the museum's photographs; each links to its page.
- 334 Care: clinic waiting room by Micah Sittig (Flickr, CC BY 2.0), park photo credited in the demo, faces blurred. Answers come from a small list of topics, no AI is called; waiting times are imaginary. The conversation only looks like WhatsApp: no message is sent.
- 334 Route: Sentinel-2 satellite mosaic (contains modified Copernicus Sentinel data), relief from Terrain Tiles (AWS open data), roads and ferries from Natural Earth (public domain), prepared by geo.py. Trucks, customers, prices and closures are imaginary, distances approximate.
- 334 Stay: six 360-degree photographs, Poly Haven CC0. Different real places, one imaginary hotel.
- 334 Clause: contract, amounts and review written for the demonstration (contract.json); desk photograph Poly Haven CC0 (wood_cabinet_worn_long). Questions are recognised by keywords, no AI is called. Not legal advice.
- 334 Load: container walls, goods, plywood and freight_station, Poly Haven CC0, prepared by cargo.py. packing.js is an original algorithm (no overlap, every piece supported, weight limits); container sizes are typical ones.
- Starting ideas sent by Soufix, no code or picture copied: MedQueuePro (MIT), interactive-garment-starter (MIT, its pictures are AI generated), cbm-pack-optimizer (no licence), supplylens-ai (MIT), ShineResort (MIT, its Unsplash photos are not used), BrightClause (MIT).
- Titles: Funnel Display, SIL OFL (fonts/funnel-OFL.txt).
- Before adding a photograph: check the licence, blur faces, avoid clubs, players and brands.

Dishes (.glb, .usdz): put the models next to a bundled bake.js, then `node bake.cjs <url> ../../demos/restaurant`.
334 Tables: outlines and boxes in tables.js were placed by hand on each photograph; nothing is detected live. A real installation needs a detection model: YOLO (Ultralytics) is AGPL-3.0 or paid for commercial use, to settle before selling.

Adrar stadium: `python adrar.py OUT 3840 12 name=x,y,z` (Python with bpy 5) renders one seat in about 2 minutes on 4 cores. stadium.js uses the same curve: change both together. Rows, block numbers and seat colours are estimates; no official seating plan is published.
