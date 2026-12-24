"""Prepares the scanned goods of "334 Load": joins, lightens and scales each Poly Haven model (CC0) to a freight size, then exports one small .glb per kind.
python cargo.py FOLDER_OF_MODELS OUT   (Python with bpy 5; FOLDER/<name>/<name>.gltf, 1k textures)"""
import bpy, sys, os
SRC, OUT = sys.argv[1:3]
# name: model, length (x), width (y), height (z) in metres, faces kept, quarter turn
KIND = {"box": ("cardboard_box_01", .60, .40, .40, 1500), "crate": ("wooden_crate_01", 1.20, .60, .50, 2600), "long": ("wooden_crate_02", 1.80, .80, .70, 2600), "drum": ("Barrel_01", .60, .60, .90, 1500)}
for k, (m, l, w, t, n) in KIND.items():
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=os.path.join(SRC, m, m + ".gltf"))
    o = [x for x in bpy.context.scene.objects if x.type == "MESH"]; bpy.context.view_layer.objects.active = o[0]
    for x in o: x.select_set(True)
    if len(o) > 1: bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active; o.parent = None; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    f = len(o.data.polygons); d = o.modifiers.new("d", "DECIMATE"); d.ratio = min(1, n / f); bpy.ops.object.modifier_apply(modifier="d")
    lo = [min(v.co[i] for v in o.data.vertices) for i in range(3)]; hi = [max(v.co[i] for v in o.data.vertices) for i in range(3)]; s = [hi[i] - lo[i] for i in range(3)]; turn = s[1] > s[0] * 1.02
    for v in o.data.vertices:
        p = [v.co[i] - (lo[i] + hi[i]) / 2 for i in range(3)]; p[2] = v.co[2] - lo[2]; q = s
        if turn: p = [p[1], -p[0], p[2]]; q = [s[1], s[0], s[2]]
        v.co = (p[0] * l / q[0], p[1] * w / q[1], p[2] * t / q[2])
    o.name = k; print(k, f, len(o.data.polygons), [round(x, 2) for x in s], turn)
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, k + ".glb"), export_format="GLB", export_image_format="WEBP", export_image_quality=78, use_selection=True)
