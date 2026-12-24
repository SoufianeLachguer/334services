"""The dining room of the "334 Tables" demonstration, seen by its camera. python dining.py <width> <samples> <out folder>
Writes room.png and depth.png (distance along the view axis, 0 to 16 m, on two channels), so that the page can place moving guests between the furniture."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
import kit; from kit import *
import numpy as np
kit.H = HH = 3.3
# x, y, seats: the same list is in tables.js
TABLES = [(4.2, 1.55, 4), (6.9, 1.55, 4), (9.1, 1.55, 2), (2.1, 4.25, 2), (4.9, 4.25, 4), (7.8, 4.25, 4), (3.0, 6.85, 4), (5.75, 6.85, 2), (8.3, 6.85, 4)]
CAM, AIM, LENS = (.22, .22, 2.95), (5.7, 4.3, .28), 86
W, L = 10.4, 8.7
box(W / 2, L / 2, -.1, W + .4, L + .4, .1, FLOOR, 0); box(W / 2, L / 2, HH, W + .4, L + .4, .1, CEIL, 0)
def wall(x0, y0, x1, y1, m, holes=(), t=.14):
    ax = abs(x1 - x0) > abs(y1 - y0); a0, a1 = (x0, x1) if ax else (y0, y1); c = (y0 + y1) / 2 if ax else (x0 + x1) / 2; cur = a0
    def seg(a, b, za, zb):
        if b - a > .001 and zb - za > .001: box(*(((a + b) / 2, c) if ax else (c, (a + b) / 2)), za, *((b - a, t) if ax else (t, b - a)), zb - za, m, 0)
    for a, b, z0, z1 in holes: seg(cur, a, 0, HH); seg(a, b, 0, z0); seg(a, b, z1, HH); cur = b
    seg(cur, a1, 0, HH)
wall(-.07, 0, -.07, L, WALL); wall(0, -.07, W, -.07, WALL); wall(0, L + .07, W, L + .07, NAVY); HOLES = [(.5, 2.1, .85, 2.7), (2.4, 3.5, 0, 2.7), (3.9, 6.0, .85, 2.7), (6.3, 8.3, .85, 2.7)]; wall(W + .07, 0, W + .07, L, WALL, HOLES)
def bar(y0, y1, z0, z1): box(W + .07, (y0 + y1) / 2, z0, .08, y1 - y0, z1 - z0, BLACK, .004)
for a, b, z0, z1 in HOLES: bar(a, b, z0, z0 + .06); bar(a, b, z1 - .06, z1); bar(a, a + .06, z0, z1); bar(b - .06, b, z0, z1); (b - a > 1.3) and bar((a + b) / 2 - .03, (a + b) / 2 + .03, z0, z1)
box(W + .07, 3.4, .95, .1, .02, .3, BRASS, .003); box(W - .7, 2.95, .001, 1.1, 1.2, .015, mat("mat", "3a3a38", 1, bump=1, scale=90), .003)
# back wall: tiles, shelves, bar
box(5.2, L - .006, 0, 6.6, .012, 1.35, ZEL, 0); box(5.2, L - .2, .98, 6.6, .4, .05, STONE, .006); box(5.2, L - .2, 0, 6.5, .36, .98, OAKV, .004)
for z in (1.75, 2.2): box(5.2, L - .15, z, 5.6, .26, .04, OAK, .004); box(5.2, L - .03, z - .03, 5.4, .02, .02, GLOW, .002)
r = random.Random(5); GL = ["3f5a3c", "6a3b22", "c9b48a", "22394b", "8a2f22", "d9cfc0"]
for z in (1.79, 2.24):
    x = 2.55
    while x < 7.8:
        k = r.random(); m = mat("bt" + (c := r.choice(GL)), c, .12, coat=.6)
        if k < .72: h = .24 + r.random() * .08; lathe(x, L - .15, z, [(.036, 0), (.038, h * .6), (.013, h * .78), (.013, h), (.0, h)], m, 20); x += .1 + r.random() * .05
        elif k < .86: books(x, L - .15, z, 4); x += .24
        else: pot(x + .08, L - .15, z, .08, .13, r.choice([WHITE, CLAY])); [leaf((x + .08, L - .15, z + .1), i * 1.1, .7, .3, .06, LEAF, 1.8) for i in range(8)]; x += .34
box(4.0, L - .2, 1.03, .5, .32, .36, CHROME, .03); [lathe(4.6 + i * .11, L - .22, 1.03, [(.035, 0), (.045, .08), (.043, .08), (.03, .01)], WHITE) for i in range(8)]; [lathe(6.4 + i * .12, L - .2, 1.03, [(.03, 0), (.005, .01), (.005, .08), (.035, .12), (.03, .2), (.028, .2)], GLASS) for i in range(9)]
art(1.05, L - .005, 1.9, .9, 1.2, "s", 5); art(9.4, L - .005, 1.9, .9, 1.2, "s", 21)
plant(.6, 8.1, 0, 1.25, DARKC); plant(9.85, 8.15, 0, 1.25, CLAY, "palm"); plant(9.95, .4, 0, 1.0, WHITE, "snake"); plant(.55, 6.0, 0, 1.0, CLAY, "palm")
def chair(x, y, d):  # d = side where the back is
    cushion(x, y, .43, .42, .42, .05, NAVYF if int(x * 10) % 2 else SAND, puff=.3); [rod((x + a, y + b, 0), (x + a * .85, y + b * .85, .44), .014, OAKV) for a in (-.19, .19) for b in (-.19, .19)]; [rod((x + d * .17, y + b, .44), (x + d * .23, y + b * .95, .8), .013, OAKV) for b in (-.18, .18)]
    P = [(x + d * (.23 + .05 * math.cos(t * 1.4)), y + .2 * t, .77) for t in [i / 5 - 1 for i in range(11)]]; [rod(P[i], P[i + 1], .024, OAKV) for i in range(10)]
for n, (x, y, s) in enumerate(TABLES):
    b = 1.3 if s == 4 else .72; box(x, y, .72, .8, b, .035, OAK, .012); rod((x, y - b * .28, .02), (x, y - b * .28, .72), .035, BLACK); rod((x, y + b * .28, .02), (x, y + b * .28, .72), .035, BLACK) if s == 4 else None
    [cyl(x, y + v, 0, .22, .02, BLACK) for v in ((-b * .28, b * .28) if s == 4 else (0,))]
    for v in ((-.32, .32) if s == 4 else (0,)):
        for d in (-1, 1): chair(x + d * .66, y + v, d); lathe(x + d * .24, y + v, .756, [(.08, 0), (.12, .012), (.121, .018), (.075, .008)], WHITE); lathe(x + d * .1, y + v + .16, .756, [(.03, 0), (.033, .1), (.031, .1), (.028, .006)], GLASS); box(x + d * .24, y + v - .17, .756, .16, .05, .006, LINEN, .002)
    lathe(x, y, .756, [(.03, 0), (.045, .05), (.03, .1), (.015, .13)], CLAY if n % 2 else WHITE); [leaf((x, y, .87), i * 1.5 + n, 1.0, .16, .03, LEAF2, .8) for i in range(5)]
    pendant(x, y, 2.05, .2, BRASS if n % 2 else mat("navymetal", "1d3344", .3, metal=.4), 26)
# street
box(W + 7, 4, -.16, 14, 40, .1, mat("street", "8f8a82", .9, bump=.3, scale=8), 0); q = random.Random(2)
for i in range(9): c = q.choice(["d9cdbb", "e3dbcf", "c98f6b", "b9a68f"]); y = -14 + i * 4.4; box(W + 13, y, -.1, 6, 4.3, 9 + q.random() * 4, mat("h" + c, c, .9), 0); [box(W + 9.98, y + v, z, .06, 1.0, 1.7, mat("win", "39444c", .15, metal=.2), 0) for v in (-1.1, 1.1) for z in (1, 4, 7)]
for y in (0, 5, 9.5): rod((W + 5, y, 0), (W + 5, y, 2.4), .09, WAL); lathe(W + 5, y, 1.9, [(.3, 0), (1.3, .7), (1.5, 1.6), (1, 2.7), (.01, 3.2)], mat("tree", "4c6b3c", .95, bump=1, scale=1.4, var=.4), 12)
wd = D.worlds.new("w"); S.world = wd; wd.use_nodes = True; N, K = wd.node_tree.nodes, wd.node_tree.links; sky = N.new("ShaderNodeTexSky"); sky.sun_elevation = math.radians(26); sky.sun_rotation = math.radians(280); sky.sun_size = math.radians(2); sky.sun_intensity = .6; K.new(sky.outputs[0], N["Background"].inputs[0]); N["Background"].inputs[1].default_value = .3
for x, y in ((3, 2.5), (7.4, 2.5), (3, 6.2), (7.4, 6.2)): l = D.lights.new("f", "AREA"); l.size = 2.4; l.energy = 34; l.color = (1, .92, .82); o = D.objects.new("f", l); o.location = (x, y, HH - .03); S.collection.objects.link(o); o.visible_camera = o.visible_glossy = False
width, spp, out = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
c = D.cameras.new("c"); o = D.objects.new("c", c); S.collection.objects.link(o); S.camera = o; o.location = CAM; o.rotation_euler = (Vector(AIM) - Vector(CAM)).to_track_quat("-Z", "Y").to_euler(); c.angle = math.radians(LENS); c.clip_start = .05
S.render.engine = "CYCLES"; S.render.resolution_x, S.render.resolution_y = width, width * 3 // 4; k = S.cycles; k.samples = spp; k.use_denoising = True; k.denoiser = "OPENIMAGEDENOISE"; k.max_bounces = 7; k.diffuse_bounces = 4; k.sample_clamp_indirect = 5; k.caustics_reflective = k.caustics_refractive = False
S.view_settings.view_transform = "AgX"; S.view_settings.look = "AgX - Medium High Contrast"; S.view_settings.exposure = .55; S.render.image_settings.file_format = "PNG"; S.render.filepath = os.path.join(out, "room.png"); bpy.ops.render.render(write_still=True)
# depth of the furniture: one ray per pixel; floor, walls and ceiling count as far away because no guest can be behind them
import OpenEXR
from PIL import Image
dw, dh = 1600, 1200; S.render.resolution_x, S.render.resolution_y = dw, dh; k.samples = 1; k.use_denoising = False; k.filter_width = .01; k.max_bounces = 0; S.view_layers[0].use_pass_z = True; f = S.render.image_settings
if hasattr(f, "media_type"): f.media_type = "MULTI_LAYER_IMAGE"
f.file_format = "OPEN_EXR_MULTILAYER"; f.color_depth = "32"; tmp = os.path.join(out, "depth.exr"); S.render.filepath = tmp; bpy.ops.render.render(write_still=True)
Z = np.array(next(c.pixels for p in OpenEXR.File(tmp, separate_channels=True).parts for n, c in p.channels.items() if n.endswith("Depth.Z"))); os.remove(tmp)
ta = math.tan(math.radians(LENS) / 2); q = np.array(o.matrix_world.to_3x3()); X = ((np.arange(dw) + .5) / dw * 2 - 1) * ta; Y = (1 - (np.arange(dh) + .5) / dh * 2) * ta * dh / dw; X, Y = np.meshgrid(X, Y); P = np.stack([X * Z, Y * Z, -Z], -1) @ q.T + np.array(CAM)
Z = np.where((P[..., 2] > .03) & (P[..., 0] > .02) & (P[..., 0] < W - .02) & (P[..., 1] > .02) & (P[..., 1] < L - .45), np.minimum(Z, 16), 16)
v = np.round(Z / 16 * 65535).astype(int); Image.fromarray(np.stack([v >> 8, v & 255, v * 0], -1).astype("uint8")).save(os.path.join(out, "depth.png"), optimize=True)
