Four demonstrations for the "Made for your trade" cards: a 3D restaurant menu, free tables seen by a camera, a stadium ticket office and a flat visited in 360 degrees.
No code comes from DishAR (no licence) or StadiView (noncommercial licence); only the general idea was shared.
Models and pictures, all CC0: croissant, carrot cake, lemon, lime, wooden table and room light from Poly Haven; avocado and fish from Microsoft (Khronos glTF Sample Assets).
Build: `sh build.sh`. Dishes (.glb, .usdz): bundle bake.js next to the source models, then `node bake.cjs <url> ../../demos/restaurant`.
334 Estate (estate.js): original, no code from 360-tour (no licence). The flat is drawn by estate/flat.py: `python flat.py <room> 3584 28 out.png` for each of the four rooms, then saved as .webp in ../../demos/estate.
334 Tables (tables.js): the room and its depth are drawn by tables/dining.py: `python dining.py 1600 40 <folder>`, then room.png saved as .webp and depth.png kept as it is (never recompress it: its colours are distances). The rules "taken / free" come from Restaurant-Table-Occupancy-Detection (MIT, notice in ../../demos/tables/LICENSE.txt). Its YOLO model is not used: it is AGPL-3.0 or paid for commercial use, to settle before selling a real installation.
Both scenes use kit.py helpers or their own copy; they need `pip install bpy OpenEXR pillow numpy`.
