Four demonstrations for the "Made for your trade" cards: a 3D menu, free tables seen by a camera, a stadium ticket office and a house visited in 360 degrees.
Every picture is a photograph or a scan of something real: Soufix does not want drawn scenes here.
No code comes from DishAR, 360-tour (no licence) or StadiView (noncommercial licence); only the general idea was shared.
Build: `sh build.sh`. pano.js is the 360-degree photo viewer shared by estate.js and stadium.js (`<name>.webp`, then `<name>-8k.webp` on large screens).

Sources
- Poly Haven, CC0. Menu: strawberry_chocolate_cake, carrot_cake, croissant, food_*, carved_wooden_plate, wooden_cutting_board, wooden_bowl_01, wooden_table_02, room bush_restaurant. House: lythwood_lounge, cayley_interior, relax_inn_seaview_suite, modern_bathroom. Stadium: stadium_01 (advertising banners painted over). Tables: garden = bush_restaurant.
- Flickr, CC BY 2.0, credit shown in each demo. Tables: hall (U.S. Army), cafe (Miguel Vieira), faces blurred in the files. Stadium: view-main (Leon), view-side (Pablo Matamoros), view-north (John Lord), view-south (Sapporo Dome 2009).
- Before adding a photograph: check the licence, blur faces, avoid clubs, players and brands.

Dishes (.glb, .usdz): put the models next to a bundled bake.js, then `node bake.cjs <url> ../../demos/restaurant`.
334 Tables: outlines and boxes in tables.js were placed by hand on each photograph; nothing is detected live. A real installation needs a detection model: YOLO (Ultralytics) is AGPL-3.0 or paid for commercial use, to settle before selling.
