"""The flat of the "334 Estate" tour, drawn and lit entirely by this script (no outside model or picture).
python flat.py <room|test:room[:yaw]> <width> <samples> <out.png>      needs: pip install bpy
1 unit = 1 m. x to the east, y to the north, the large windows look south (y = 0)."""
import bpy, math, random, sys
from mathutils import Vector
random.seed(334)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; D = bpy.data
H = 2.75
EYES = {"living": (3.3, 2.7), "kitchen": (3.75, 5.25), "bedroom": (8.0, 3.0), "bathroom": (8.55, 6.1)}

# ---------------------------------------------------------------- materials
def mat(name, col, rough=.5, metal=0, bump=0, scale=40, coat=0, sheen=0, var=0, stretch=(1, 1, 1), emit=0, trans=0):
    if name in D.materials: return D.materials[name]
    m = D.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N["Principled BSDF"]
    c = tuple(((int(col[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4 if int(col[i:i + 2], 16) > 10 else int(col[i:i + 2], 16) / 255 / 12.92 for i in (0, 2, 4)) + (1,)
    b.inputs["Base Color"].default_value = c; b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    b.inputs["Coat Weight"].default_value = coat; b.inputs["Sheen Weight"].default_value = sheen; b.inputs["Transmission Weight"].default_value = trans
    if emit: b.inputs["Emission Color"].default_value = c; b.inputs["Emission Strength"].default_value = emit
    if bump or var:
        t = N.new("ShaderNodeTexCoord"); mp = N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = stretch; n = N.new("ShaderNodeTexNoise")
        n.inputs["Scale"].default_value = scale; n.inputs["Detail"].default_value = 6; L.new(t.outputs["Object"], mp.inputs[0]); L.new(mp.outputs[0], n.inputs["Vector"])
        if bump: bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = bump; bp.inputs["Distance"].default_value = .01; L.new(n.outputs[0], bp.inputs["Height"]); L.new(bp.outputs[0], b.inputs["Normal"])
        if var:
            r = N.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = .3; r.color_ramp.elements[1].position = .72
            r.color_ramp.elements[0].color = tuple(v * (1 - var) for v in c[:3]) + (1,); r.color_ramp.elements[1].color = tuple(min(1, v * (1 + var * .6)) for v in c[:3]) + (1,); L.new(n.outputs[0], r.inputs[0]); L.new(r.outputs[0], b.inputs["Base Color"])
    return m
def planks():
    m = D.materials.new("floor"); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N["Principled BSDF"]
    t = N.new("ShaderNodeTexCoord"); br = N.new("ShaderNodeTexBrick"); br.offset = .37; br.inputs["Scale"].default_value = 1; br.inputs["Brick Width"].default_value = 1.7; br.inputs["Row Height"].default_value = .16
    br.inputs["Mortar Size"].default_value = .0014; br.inputs["Color1"].default_value = (.36, .22, .125, 1); br.inputs["Color2"].default_value = (.47, .31, .185, 1); br.inputs["Mortar"].default_value = (.1, .06, .035, 1)
    mp = N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (1.1, 17, 1); n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 3; n.inputs["Detail"].default_value = 9; n.inputs["Distortion"].default_value = .6
    mx = N.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs[0].default_value = .75; r = N.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = .34; r.color_ramp.elements[0].color = (.5, .44, .38, 1); r.color_ramp.elements[1].position = .62
    L.new(t.outputs["Object"], br.inputs["Vector"]); L.new(t.outputs["Object"], mp.inputs[0]); L.new(mp.outputs[0], n.inputs["Vector"]); L.new(n.outputs[0], r.inputs[0]); L.new(br.outputs["Color"], mx.inputs[6]); L.new(r.outputs[0], mx.inputs[7]); L.new(mx.outputs[2], b.inputs["Base Color"])
    bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = .25; bp.inputs["Distance"].default_value = .004; L.new(br.outputs["Fac"], bp.inputs["Height"]); bp.invert = True; L.new(bp.outputs[0], b.inputs["Normal"]); b.inputs["Roughness"].default_value = .34
    return m
def tiles(name, col, w, h, joint, off=0., rough=.18, var=.05, vertical=False):
    m = D.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N["Principled BSDF"]; t = N.new("ShaderNodeTexCoord"); br = N.new("ShaderNodeTexBrick"); br.offset = off
    br.inputs["Scale"].default_value = 1; br.inputs["Brick Width"].default_value = w; br.inputs["Row Height"].default_value = h; br.inputs["Mortar Size"].default_value = .003; br.inputs["Color1"].default_value = tuple(v * (1 - var) for v in col) + (1,); br.inputs["Color2"].default_value = tuple(v * (1 + var) for v in col) + (1,); br.inputs["Mortar"].default_value = joint + (1,)
    src = t.outputs["Object"]
    if vertical:
        s = N.new("ShaderNodeSeparateXYZ"); c = N.new("ShaderNodeCombineXYZ"); a = N.new("ShaderNodeMath"); L.new(src, s.inputs[0]); L.new(s.outputs[0], a.inputs[0]); L.new(s.outputs[1], a.inputs[1]); L.new(a.outputs[0], c.inputs[0]); L.new(s.outputs[2], c.inputs[1]); src = c.outputs[0]
    L.new(src, br.inputs["Vector"]); L.new(br.outputs["Color"], b.inputs["Base Color"]); bp = N.new("ShaderNodeBump"); bp.invert = True; bp.inputs["Strength"].default_value = .5; bp.inputs["Distance"].default_value = .003; L.new(br.outputs["Fac"], bp.inputs["Height"]); L.new(bp.outputs[0], b.inputs["Normal"]); b.inputs["Roughness"].default_value = rough
    return m
FLOOR = planks(); TILE = tiles("tile", (.62, .59, .55), .6, .6, (.42, .4, .37), rough=.28); ZEL = tiles("zellige", (.045, .12, .16), .075, .2, (.3, .32, .32), .5, .12, .3, True); SPLASH = tiles("splash", (.72, .69, .64), .2, .075, (.55, .52, .48), .5, .15, .06, True)
WALL = mat("wall", "efeae3", .85, bump=.05, scale=90); WARM = mat("warm", "c9b7a3", .85, bump=.05, scale=90); NAVY = mat("navywall", "22394b", .8, bump=.05, scale=90); CEIL = mat("ceil", "f6f3ee", .9)
OAK = mat("oak", "b98a5c", .42, var=.28, scale=3, stretch=(1.2, 14, 14)); OAKV = mat("oakv", "b98a5c", .42, var=.28, scale=3, stretch=(14, 14, 1.2)); WAL = mat("walnut", "6a452c", .38, var=.35, scale=3, stretch=(1.2, 14, 14))
CAB = mat("cab", "1d3344", .38, coat=.15); STONE = mat("stone", "e6e0d8", .16, var=.16, scale=2.2, coat=.3); BLACK = mat("black", "16181a", .38, metal=.6); BRASS = mat("brass", "b98d4f", .25, metal=1); CHROME = mat("chrome", "d8d8d8", .08, metal=1)
CREAM = mat("cream", "ddd2c2", .95, bump=.5, scale=170, sheen=.3); TERRA = mat("terra", "b8573b", .95, bump=.5, scale=170, sheen=.3); NAVYF = mat("navyf", "24435a", .95, bump=.5, scale=170, sheen=.3); SAND = mat("sand", "c2a988", .95, bump=.5, scale=170, sheen=.3)
LINEN = mat("linen", "f1ede6", .95, bump=.35, scale=60, sheen=.2); RUG = mat("rug", "d9cdbb", 1, bump=1, scale=130, var=.12, sheen=.4); WHITE = mat("white", "f7f6f3", .12, coat=.5); CLAY = mat("clay", "c27a55", .8, bump=.15, scale=30); DARKC = mat("darkc", "2b2f31", .7)
LEAF = mat("leaf", "3f6a37", .45, var=.35, scale=6); LEAF2 = mat("leaf2", "6f8a58", .5, var=.3, scale=6); SOIL = mat("soil", "33251b", 1, bump=1, scale=60); GLOW = mat("glow", "ffd9a8", emit=9); SCREEN = mat("screen", "0a0c0f", .12, coat=1); MIRROR = mat("mirror", "f2f4f4", .01, metal=1)
GLASS = mat("glass", "dfeaec", .02); GLASS.node_tree.nodes["Principled BSDF"].inputs["IOR"].default_value = 1.05; GLASS.node_tree.nodes["Principled BSDF"].inputs["Alpha"].default_value = .16

# ---------------------------------------------------------------- shapes
def link(me, name, m, loc=(0, 0, 0), rot=(0, 0, 0)):
    o = D.objects.new(name, me); S.collection.objects.link(o); o.location = loc; o.rotation_euler = rot
    if m: me.materials.append(m)
    return o
def bevel(o, w, seg=3):
    if w: b = o.modifiers.new("b", "BEVEL"); b.width = w; b.segments = seg; b.limit_method = "ANGLE"; [setattr(p, "use_smooth", True) for p in o.data.polygons]; n = o.modifiers.new("n", "WEIGHTED_NORMAL"); n.keep_sharp = True
    return o
def box(x, y, z, w, d, h, m, bv=.004, rot=0, tilt=(0, 0)):
    """x, y: centre; z: bottom"""
    v = [(a * w / 2, b * d / 2, c * h / 2) for a in (-1, 1) for b in (-1, 1) for c in (-1, 1)]
    me = D.meshes.new("b"); me.from_pydata(v, [], [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]); me.update()
    return bevel(link(me, "box", m, (x, y, z + h / 2), (tilt[0], tilt[1], rot)), min(bv, w / 2.2, d / 2.2, h / 2.2))
def cushion(x, y, z, w, d, h, m, rot=0, tilt=(0, 0), puff=.5):
    """soft block: a box subdivided, its faces swollen in the middle"""
    n = 10; V, F, idx = [], [], {}
    def vid(p):
        k = tuple(round(c, 5) for c in p)
        if k not in idx: idx[k] = len(V); V.append(p)
        return idx[k]
    for ax in range(3):
        for s in (-1, 1):
            for i in range(n):
                for j in range(n):
                    q = []
                    for a, b in ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)):
                        p = [0, 0, 0]; p[ax] = s; p[(ax + 1) % 3] = a / n * 2 - 1; p[(ax + 2) % 3] = b / n * 2 - 1; q.append(vid(tuple(p)))
                    F.append(q if s > 0 else q[::-1])
    R = min(w, d, h) * .32; out = []
    for p in V:
        hw = (w / 2, d / 2, h / 2); q = [p[k] * hw[k] for k in range(3)]; c = [max(-hw[k] + R, min(hw[k] - R, q[k])) for k in range(3)]; v = Vector([q[k] - c[k] for k in range(3)])
        if v.length > 1e-6: v = v.normalized() * R
        t = min(range(3), key=lambda k: (w, d, h)[k]); o1, o2 = [k for k in range(3) if k != t]; f = (1 - p[o1] ** 2) * (1 - p[o2] ** 2); r = [c[k] + v[k] for k in range(3)]; r[t] *= 1 + puff * f * .6; out.append(r)
    me = D.meshes.new("c"); me.from_pydata(out, [], F); me.update(); [setattr(q, "use_smooth", True) for q in me.polygons]
    return link(me, "cushion", m, (x, y, z + h / 2), (tilt[0], tilt[1], rot))
def lathe(x, y, z, prof, m, seg=48, rot=(0, 0, 0)):
    """turned shape; prof = [(radius, height), ...]"""
    V = [(r * math.cos(a), r * math.sin(a), h) for r, h in prof for a in [k / seg * math.tau for k in range(seg)]]; n = len(prof)
    F = [(i * seg + k, i * seg + (k + 1) % seg, (i + 1) * seg + (k + 1) % seg, (i + 1) * seg + k) for i in range(n - 1) for k in range(seg)]
    if prof[0][0] > .0005: F.append(tuple(range(seg))[::-1])
    if prof[-1][0] > .0005: F.append(tuple((n - 1) * seg + k for k in range(seg)))
    me = D.meshes.new("l"); me.from_pydata(V, [], F); me.update(); [setattr(p, "use_smooth", len(p.vertices) == 4) for p in me.polygons]; o = link(me, "lathe", m, (x, y, z), rot); e = o.modifiers.new("e", "EDGE_SPLIT"); e.split_angle = math.radians(40); return o
def cyl(x, y, z, r, h, m, seg=32, rot=(0, 0, 0)): return lathe(x, y, z, [(r, 0), (r, h)], m, seg, rot)
def rod(a, b, r, m):
    a, b = Vector(a), Vector(b); d = b - a; o = cyl(*a, r, d.length, m, 14); o.rotation_euler = d.to_track_quat("Z", "Y").to_euler(); return o
def curtain(x0, x1, y, z0, z1, m, waves=9, amp=.045):
    n = waves * 12; V = []; F = []
    for i in range(n + 1):
        u = i / n
        for j in range(9): k = j / 8; V.append((x0 + (x1 - x0) * u, y + math.sin(u * waves * math.tau) * amp * (.55 + .45 * (1 - k)) + math.sin(u * 7) * .012, z0 + (z1 - z0) * k))
    for i in range(n):
        for j in range(8): a = i * 9 + j; F.append((a, a + 9, a + 10, a + 1))
    me = D.meshes.new("cu"); me.from_pydata(V, [], F); me.update(); [setattr(p, "use_smooth", True) for p in me.polygons]; return link(me, "curtain", m)
def leaf(base, yaw, pitch, L, W, m, droop=.6, fold=.25):
    V = []; F = []; n = 9; p = Vector(base); a = pitch
    for i in range(n + 1):
        t = i / n; w = W * math.sin(math.pi * min(1, t * .93 + .05)) ** .8; dx = Vector((math.cos(yaw) * math.cos(a), math.sin(yaw) * math.cos(a), math.sin(a))); s = Vector((-math.sin(yaw), math.cos(yaw), 0)); up = s.cross(dx)
        V += [p - s * w / 2 - up * w * fold, p.copy(), p + s * w / 2 - up * w * fold]; p = p + dx * L / n; a -= droop / n
    for i in range(n): k = i * 3; F += [(k, k + 1, k + 4, k + 3), (k + 1, k + 2, k + 5, k + 4)]
    me = D.meshes.new("lf"); me.from_pydata([tuple(v) for v in V], [], F); me.update(); [setattr(q, "use_smooth", True) for q in me.polygons]; return link(me, "leaf", m)
def pot(x, y, z, r, h, m): lathe(x, y, z, [(r * .72, 0), (r * .8, h * .1), (r, h * .9), (r, h), (r * .9, h), (r * .88, h * .86)], m); cyl(x, y, z + h * .8, r * .88, .01, SOIL)
def plant(x, y, z=0, s=1, pm=CLAY, kind="fig"):
    pot(x, y, z, .19 * s, .34 * s, pm); z0 = z + .28 * s
    if kind == "snake":
        for i in range(15): a = i * 2.4; leaf((x + math.cos(a) * .07 * s, y + math.sin(a) * .07 * s, z0), a, 1.35 + random.random() * .15, (.5 + random.random() * .35) * s, .07 * s, LEAF2 if i % 3 else LEAF, .15, .35)
    elif kind == "palm":
        for i in range(17): a = i * 2.4; leaf((x, y, z0), a, 1.05 + random.random() * .35, (.75 + random.random() * .4) * s, .15 * s, LEAF, 1.5 + random.random() * .5)
    else:
        for k in range(3):
            a0 = k * 2.1; top = (x + math.cos(a0) * .16 * s, y + math.sin(a0) * .16 * s, z + (1.35 + k * .18) * s); rod((x, y, z0), top, .011 * s, WAL)
            for i in range(17): t = .3 + .7 * i / 16; b = [(x, y, z0)[c] * (1 - t) + top[c] * t for c in range(3)]; leaf(b, i * 2.4 + k, .5 + random.random() * .5, (.2 + random.random() * .12) * s, .14 * s, LEAF if i % 4 else LEAF2, 1.1)
def books(x, y, z, n, m0=None, rot=0):
    cs = ["e9e4e0", "22394b", "b8573b", "c2a988", "6f8a58", "8b9aa3"]; dx = 0
    for i in range(n): w = .022 + random.random() * .025; hh = .19 + random.random() * .08; c = random.choice(cs); box(x + math.cos(rot) * dx, y + math.sin(rot) * dx, z, w, .15, hh, mat("bk" + c, c, .7), .002, rot); dx += w + .002
def art(x, y, z, w, h, axis, seed):
    """framed abstract print, against a wall. axis: direction the picture faces"""
    r = random.Random(seed); f = {"n": 0, "s": math.pi, "e": -math.pi / 2, "w": math.pi / 2}[axis]; ca, sa = math.cos(f), math.sin(f)
    def P(u, v, d): return x + ca * u - sa * d, y + sa * u + ca * d, z + v
    def slab(u, v, w, h, d, t, m, bv=.002): a = P(u, v - h / 2, d); return box(a[0], a[1], a[2], w, t, h, m, bv, f)
    slab(0, 0, w, h, .012, .024, OAKV, .003); slab(0, 0, w - .04, h - .04, .0255, .004, mat("paper", "f3eee6", .9), 0); cs = ["22394b", "b8573b", "c2a988", "8b9aa3", "d9a07c"]; r.shuffle(cs)
    for i, c in enumerate(cs[:4]):
        R = min(w, h) * (.15 + r.random() * .14); u, v = (r.random() - .5) * (w * .8 - 2 * R), (r.random() - .5) * (h * .8 - 2 * R); q = P(u, v, .028 + i * .0006); V = [(0, 0)] ; k0 = r.random() * 6; span = math.pi if i % 2 else math.tau
        pts = [(R * math.cos(k0 + t / 40 * span), R * math.sin(k0 + t / 40 * span)) for t in range(41 if i % 2 else 40)]; me = D.meshes.new("a"); me.from_pydata([(ca * a, sa * a, b) for a, b in pts], [], [tuple(range(len(pts)))]); me.update(); link(me, "art", mat("ink" + c, c, .9), q)
def light(x, y, z, p, size=.1, col=(1, .78, .55)): l = D.lights.new("p", "POINT"); l.energy = p; l.color = col; l.shadow_soft_size = size; o = D.objects.new("p", l); o.location = (x, y, z); S.collection.objects.link(o)
def pendant(x, y, z, r, m, p=12): lathe(x, y, z, [(r, 0), (r * .96, r * .25), (r * .7, r * .62), (r * .22, r * .85), (.02, r * .95)], m); rod((x, y, z + r * .9), (x, y, H), .004, BLACK); lathe(x, y, z + r * .12, [(.001, 0), (.045, .03), (.045, .07), (.001, .1)], GLOW, 20); light(x, y, z + .02, p)
def handle(x, y, z, w, axis="y"): box(x, y, z, w if axis == "y" else .02, .02 if axis == "y" else w, .012, BRASS, .003)

# ---------------------------------------------------------------- walls
def wall(x0, y0, x1, y1, m, holes=(), t=.12, z1=H):
    """straight wall; holes = (start, end, bottom, top) along it"""
    ax = abs(x1 - x0) > abs(y1 - y0); L0, L1 = (x0, x1) if ax else (y0, y1); c = (y0 + y1) / 2 if ax else (x0 + x1) / 2; cur = L0
    def seg(a, b, za, zb):
        if b - a < .001 or zb - za < .001: return
        box(*(((a + b) / 2, c) if ax else (c, (a + b) / 2)), za, *((b - a, t) if ax else (t, b - a)), zb - za, m, 0)
    for a, b, z0, z2 in sorted(holes): seg(cur, a, 0, z1); seg(a, b, 0, z0); seg(a, b, z2, z1); cur = b
    seg(cur, L1, 0, z1)
def panel(x, y, w, d, z0, z1, m): box(x, y, z0, w, d, z1 - z0, m, 0)
box(5.5, 4, -.1, 11.4, 8.4, .1, FLOOR, 0); box(8.85, 6.3, -.005, 4.3, 3.4, .012, TILE, 0); box(5.5, 4, H, 11.4, 8.4, .1, CEIL, 0)
WL = (.7, 3.2, .0, 2.4), (3.6, 6.1, .0, 2.4)
wall(-.06, -.06, 11.06, -.06, WALL, [*WL, (7.5, 10.3, .0, 2.4)]); wall(-.06, 0, -.06, 8, WALL, [(5.6, 7.1, 1.05, 2.3)]); wall(-.06, 8.06, 11.06, 8.06, WALL); wall(11.06, 0, 11.06, 8, WALL, [(6.0, 7.2, 1.3, 2.3)])
wall(6.6, 0, 6.6, 8, WALL, [(3.3, 4.2, 0, 2.15), (4.95, 5.85, 0, 2.15)]); wall(6.66, 4.52, 11, 4.52, WALL)
panel(6.535, 1.65, .01, 3.28, 0, H, WARM); panel(10.995, 2.25, .01, 4.46, 0, H, NAVY); panel(8.83, 7.99, 4.3, .015, 0, H, ZEL)
def skirt(x0, y0, x1, y1): box((x0 + x1) / 2, (y0 + y1) / 2, 0, max(.014, abs(x1 - x0)), max(.014, abs(y1 - y0)), .09, CEIL, .003)
for q in ((.007, 0, .007, 5), (0, 7.993, 0.1, 7.993), (6.525, 0, 6.525, 3.24), (6.525, 4.26, 6.525, 4.9), (6.525, 5.9, 6.525, 8), (6.67, 4.455, 11, 4.455), (6.667, 0, 6.667, 3.24)): skirt(*q)
def frame(a, b, z0, z1, c, ax, n):
    d = .07
    def bar(u0, u1, za, zb): box(*(((u0 + u1) / 2, c) if ax else (c, (u0 + u1) / 2)), za, *((u1 - u0, d) if ax else (d, u1 - u0)), zb - za, BLACK, .004)
    bar(a, b, z0, z0 + .05); bar(a, b, z1 - .05, z1); [bar(a + (b - a) * i / n - (.0 if i == 0 else .05 if i == n else .025), a + (b - a) * i / n + (.05 if i == 0 else 0 if i == n else .025), z0, z1) for i in range(n + 1)]
frame(.7, 3.2, 0, 2.4, -.06, True, 2); frame(3.6, 6.1, 0, 2.4, -.06, True, 2); frame(7.5, 10.3, 0, 2.4, -.06, True, 3); frame(5.6, 7.1, 1.05, 2.3, -.06, False, 2); frame(6., 7.2, 1.3, 2.3, 11.06, False, 1)
for a, b in ((3.3, 4.2), (4.95, 5.85)):  # door cases, doors open
    for c in (a + .02, b - .02): box(6.6, c, 0, .16, .04, 2.15, OAKV, .004)
    box(6.6, (a + b) / 2, 2.13, .16, b - a, .04, OAK, .004)
box(7.1, 4.24, .01, .86, .045, 2.1, OAKV, .004); box(7.1, 4.9, .01, .86, .045, 2.1, OAKV, .004); rod((7.4, 4.2, 1.02), (7.5, 4.2, 1.02), .01, BRASS); rod((7.4, 4.94, 1.02), (7.5, 4.94, 1.02), .01, BRASS)
SHEER = mat("sheer", "f7f3ec", .95, sheen=.2); _b = SHEER.node_tree.nodes["Principled BSDF"]; _b.inputs["Alpha"].default_value = .62
for a, b in ((.18, .85), (3.12, 3.7), (5.98, 6.45)): curtain(a, b, .14, .02, 2.62, SHEER, max(3, int((b - a) * 8)))
curtain(6.8, 7.55, .15, .02, 2.62, SAND, 6); curtain(10.2, 10.9, .15, .02, 2.62, SAND, 6); rod((.1, .14, 2.64), (6.5, .14, 2.64), .012, BRASS); rod((6.75, .15, 2.64), (10.95, .15, 2.64), .012, BRASS)

# ---------------------------------------------------------------- living room
box(2.75, 2.35, 0, 3.6, 2.5, .022, RUG, .01)
def sofa(x, y, w, m):  # back to the west wall side, faces east
    box(x, y, .1, .92, w, .2, m, .05); [box(x + a, y + b, 0, .04, .04, .1, WAL) for a in (-.38, .38) for b in (-w / 2 + .1, w / 2 - .1)]
    n = 3; k = (w - .4) / n
    for i in range(n): yy = y - w / 2 + .2 + k * (i + .5); cushion(x + .06, yy, .28, .78, k - .008, .19, m, puff=.25); cushion(x - .3, yy, .45, .22, k - .012, .46, m, tilt=(0, -.16), puff=.35)
    [cushion(x, y + s * (w / 2 - .1), .1, .94, .2, .5, m, puff=.1) for s in (-1, 1)]; cushion(x - .4, y, .1, .16, w, .62, m, puff=.05)
sofa(.62, 2.35, 2.55, CREAM)
cushion(.55, 1.5, .5, .15, .46, .44, TERRA, tilt=(0, -.3), rot=.12); cushion(.6, 1.9, .49, .13, .4, .38, SAND, tilt=(0, -.35), rot=-.1); cushion(.55, 3.2, .5, .15, .46, .44, NAVYF, tilt=(0, -.3), rot=-.12)
lathe(2.45, 2.2, 0, [(.24, 0), (.25, .02), (.2, .3), (.24, .33)], WAL); lathe(2.45, 2.2, .33, [(.48, 0), (.5, .012), (.5, .03), (.48, .04)], WAL, 72); lathe(2.95, 2.75, 0, [(.02, .0), (.2, .0), (.2, .012), (.025, .03), (.025, .44), (.3, .455), (.3, .475)], BLACK)
box(2.36, 2.14, .37, .28, .2, .03, mat("mag", "e9e4e0", .6), .002, .3); box(2.37, 2.14, .4, .24, .17, .022, mat("mag2", "b8573b", .6), .002, .1); lathe(2.62, 2.36, .37, [(.05, 0), (.085, .06), (.07, .13), (.035, .17), (.04, .2)], CLAY); [leaf((2.62, 2.36, .55), a, 1.1, .3, .045, LEAF2, .5) for a in (0, 1.3, 2.6, 3.9, 5.2)]; lathe(2.95, 2.75, .476, [(.04, 0), (.045, .08), (.04, .085), (.036, .02)], WHITE)
def armchair(x, y, rot, m):
    c, s = math.cos(rot), math.sin(rot); P = lambda a, b: (x + c * a - s * b, y + s * a + c * b)
    cushion(*P(.03, 0), .3, .62, .6, .17, m, rot, puff=.35); cushion(*P(-.27, 0), .38, .16, .62, .5, m, rot, (0, 0), .3)
    for b in (-.36, .36):
        for a in (.3, -.32): rod((*P(a, b), 0), (*P(a * .9, b), .58), .017, WAL)
        rod((*P(.3, b), .58), (*P(-.33, b), .6), .02, WAL); rod((*P(.28, b), .3), (*P(-.3, b), .27), .015, WAL)
    rod((*P(.28, -.36), .3), (*P(.28, .36), .3), .015, WAL); rod((*P(-.3, -.36), .27), (*P(-.3, .36), .27), .015, WAL)
armchair(4.15, 3.3, math.pi + .5, TERRA)
box(6.3, 1.75, .18, .42, 2.4, .36, WAL, .006); [box(6.085, 1.75 - 1.2 + .4 + i * .8, .2, .012, .79, .32, WAL, .003) for i in range(3)]; [rod((6.3 + a, 1.75 + b, 0), (6.3 + a, 1.75 + b, .18), .012, BLACK) for a in (-.16, .16) for b in (-1.1, 1.1)]
box(6.5, 1.75, .85, .035, 1.55, .9, SCREEN, .006); books(6.27, .75, .54, 6, rot=math.pi / 2); lathe(6.3, 2.75, .54, [(.05, 0), (.09, .1), (.08, .2), (.03, .28), (.035, .32)], CLAY); lathe(6.3, 2.5, .54, [(.03, 0), (.05, .05), (.045, .12), (.02, .16)], WHITE)
plant(5.75, .55, 0, 1.2, WHITE); plant(.45, .5, 0, .95, CLAY, "palm"); art(.0, 1.9, 1.62, .62, .85, "e", 5); art(.0, 2.75, 1.62, .62, .85, "e", 11)
rod((.45, 4.15, .02), (.45, 4.15, 1.62), .011, BRASS); cyl(.45, 4.15, 0, .14, .02, BRASS); lathe(.45, 4.15, 1.5, [(.2, 0), (.15, .26)], mat("shade", "f3e6d0", .9, emit=1.6)); light(.45, 4.15, 1.45, 10)

# ---------------------------------------------------------------- kitchen and dining
Y = 7.68
box(2.7, Y + .02, .1, 5.2, .58, .78, CAB, .002); box(2.7, Y + .06, 0, 5.2, .5, .1, BLACK, 0); box(2.7, Y - .01, .88, 5.24, .64, .035, STONE, .004); panel(2.7, 7.99, 5.24, .016, .915, 1.5, SPLASH)
for i in range(8): x = .1 + .65 * i + .325; box(x, Y - .28, .12, .642, .02, .74, CAB, .003); handle(x, Y - .3, .8, .22)
for i in range(4): x = .1 + .65 * i + .325; box(x, 7.82, 1.5, .642, .35, .78, CAB, .004); handle(x, 7.63, 1.53, .2)
box(4.1, 7.88, 1.52, 2.35, .24, .035, OAK, .003); box(4.1, 7.88, 1.92, 2.35, .24, .035, OAK, .003)
for i in range(7): lathe(3.15 + i * .13, 7.88, 1.555, [(.04, 0), (.05, .09), (.047, .09), (.036, .01)], [WHITE, CLAY, WHITE, NAVYF][i % 4])
books(4.3, 7.88, 1.555, 9); lathe(3.3, 7.88, 1.955, [(.1, 0), (.13, .06), (.125, .06), (.09, .01)], CLAY); lathe(3.65, 7.88, 1.955, [(.05, 0), (.07, .1), (.03, .2), (.035, .23)], WHITE); pot(4.9, 7.88, 1.955, .07, .12, WHITE); [leaf((4.9, 7.88, 2.05), i * .9, .6, .3, .06, LEAF, 2) for i in range(9)]
box(5.95, 7.68, 0, .72, .64, 2.28, CAB, .004); box(5.95, 7.35, .12, .7, .012, .9, CAB, .003); box(5.95, 7.35, 1.03, .7, .012, 1.22, CAB, .003); [rod((5.68, 7.32, z), (5.68, 7.32, z + .4), .008, BRASS) for z in (.55, 1.1)]
box(1.75, 7.6, .912, .6, .5, .008, SCREEN, .003); box(1.75, 7.39, .3, .55, .012, .44, SCREEN, .004); box(3.55, 7.66, .905, .62, .4, .012, BLACK, .01); rod((3.55, 7.9, .9), (3.55, 7.9, 1.25), .012, BRASS); rod((3.55, 7.9, 1.25), (3.55, 7.68, 1.25), .012, BRASS); rod((3.55, 7.68, 1.25), (3.55, 7.68, 1.17), .012, BRASS)
lathe(.65, 7.7, .915, [(.07, 0), (.08, .16), (.075, .17), (.07, .02)], CLAY); [rod((.65 + a * .03, 7.7 + b * .03, 1), (.65 + a * .07, 7.7 + b * .06, 1.28), .006, OAK) for a, b in ((1, 0), (-1, .5), (.3, -1), (-.4, 1))]; box(.95, 7.86, .915, .3, .025, .42, OAKV, .02, tilt=(.12, 0)); lathe(4.6, 7.65, .915, [(.1, 0), (.17, .08), (.165, .08), (.09, .012)], WHITE); [lathe(4.6 + a, 7.65 + b, .955, [(.001, 0), (.035, .015), (.042, .04), (.03, .07), (.001, .075)], mat("lemon", "e0a92e", .5)) for a, b in ((0, .05), (.06, -.03), (-.06, -.03))]
box(1.9, 5.75, .72, .95, 2.1, .04, OAK, .008).rotation_euler[2] = 0; [rod((1.9 + a * .36, 5.75 + b * .85, 0), (1.9 + a * .3, 5.75 + b * .75, .72), .026, OAKV) for a in (-1, 1) for b in (-1, 1)]
def chair(x, y, rot, m=BLACK):
    c, s = math.cos(rot), math.sin(rot); P = lambda a, b, z: (x + c * a - s * b, y + s * a + c * b, z)
    cushion(*P(0, 0, 0)[:2], .43, .43, .44, .045, SAND, rot, puff=.3); [rod(P(a, b, 0), P(a * .85, b * .85, .44), .013, OAKV) for a in (-.2, .2) for b in (-.2, .2)]; [rod(P(-.18, b, .44), P(-.24, b * .95, .82), .012, OAKV) for b in (-.19, .19)]
    pts = [P(-.24 - .05 * math.cos(t * 1.4), .2 * t, .78) for t in [i / 6 - 1 for i in range(13)]]; [rod(pts[i], pts[i + 1], .022, OAKV) for i in range(12)]
for y in (5.1, 5.75, 6.4): chair(2.62, y, math.pi); chair(1.18, y, 0)
pendant(1.9, 5.3, 1.62, .2, BRASS, 14); pendant(1.9, 6.2, 1.62, .2, BRASS, 14); lathe(1.9, 5.75, .76, [(.06, 0), (.1, .08), (.08, .2), (.04, .26), (.05, .29)], WHITE); [leaf((1.9, 5.75, 1.03), i * 1.05, 1.0, .42, .06, LEAF2 if i % 2 else LEAF, .8) for i in range(9)]
for a, b in ((-.27, -.65), (.27, -.65), (.27, 0), (-.27, 0), (.27, .65), (-.27, .65)): lathe(1.9 + a, 5.75 + b, .76, [(.09, 0), (.13, .012), (.132, .018), (.085, .008)], WHITE); lathe(1.9 + a * .5, 5.75 + b + .13, .76, [(.03, 0), (.033, .1), (.031, .1), (.028, .006)], GLASS)
art(6.54, 7.0 - .35, 1.6, .7, .9, "w", 21); plant(5.95, 6.6 - .35, 0, .9, DARKC, "snake"); box(5.2, 4.55, 0, 0.001, 0.001, .001, OAK, 0)

# ---------------------------------------------------------------- bedroom
box(9.3, 2.2, 0, 2.6, 2.9, .02, RUG, .01)
box(9.85, 2.2, .1, 2.05, 1.72, .22, OAK, .02); box(10.93, 2.2, .1, .09, 2.5, 1.02, SAND, .03); [box(10.875, 2.2 - 1.25 + .3125 * (i + .5), .14, .03, .3, .94, SAND, .014) for i in range(8)]
cushion(9.86, 2.2, .3, 2.0, 1.68, .24, LINEN, puff=.12); cushion(9.5, 2.2, .44, 1.34, 1.86, .15, LINEN, puff=.35); cushion(9.02, 2.2, .52, .55, 1.92, .11, NAVYF, puff=.3)
for y in (1.78, 2.62): cushion(10.6, y, .56, .2, .68, .44, LINEN, tilt=(0, .42), puff=.6); cushion(10.42, y, .55, .16, .5, .36, SAND, tilt=(0, .5), puff=.6)
cushion(10.27, 2.2, .55, .14, .5, .3, TERRA, tilt=(0, .55), puff=.6)
for y in (.72, 3.68): box(10.72, y, .25, .42, .46, .3, WAL, .008); rod((10.72, y, 0), (10.72, y, .25), .02, BLACK); lathe(10.72, y, .55, [(.06, 0), (.075, .07), (.02, .16), (.012, .2)], CLAY); lathe(10.72, y, .74, [(.15, 0), (.1, .2)], mat("shade", "f3e6d0", .9, emit=1.6)); light(10.72, y, .8, 6)
box(10.55, .72, .55, .1, .14, .02, mat("bkn", "e9e4e0", .7), .002)
art(10.99, 2.2, 1.78, 1.3, .72, "w", 33)
box(6.93, 1.75, 0, .5, 2.5, 2.45, OAKV, .003); [box(7.19, 1.75 - 1.25 + .625 * (i + .5), .06, .02, .618, 2.36, OAKV, .003) for i in range(4)]; [rod((7.215, 1.75 + s, .95), (7.215, 1.75 + s, 1.3), .007, BRASS) for s in (-.67, -.58, .58, .67)]
plant(7.35, .45, 0, .01, WHITE); plant(10.55, .32, 0, .01); armchair(8.0, 4.0 - .02, -math.pi / 2 - .3, CREAM) if False else None
box(8.9, 4.27, .42, 1.1, .3, .05, WAL, .01); [rod((8.9 + a, 4.27 + b, 0), (8.9 + a * .95, 4.27 + b, .42), .014, BLACK) for a in (-.48, .48) for b in (-.1, .1)]; cushion(8.9, 4.27, .46, 1.04, .28, .07, SAND, puff=.2); art(8.55, 4.46, 1.6, .5, .68, "s", 41); art(9.2, 4.46, 1.6, .5, .68, "s", 48); lathe(8.75, 2.2, H - .28, [(.02, .28), (.02, .16), (.26, .13), (.3, .05), (.26, .0), (.001, 0)], mat("ceilp", "f6ead6", .8, emit=1.2)); plant(7.35, 3.05 - 2.6, 0, .85, CLAY, "palm") if False else None

# ---------------------------------------------------------------- bathroom
box(9.9, 7.66, .45, 1.9, .5, .3, WAL, .006); box(9.9, 7.65, .75, 1.94, .53, .035, STONE, .004); [box(9.9 + a, 7.405, .47, .94, .012, .26, WAL, .003) for a in (-.475, .475)]
for x in (9.45, 10.35): lathe(x, 7.62, .785, [(.13, 0), (.2, .1), (.205, .13), (.195, .13), (.12, .015)], WHITE, 56); rod((x, 7.99, 1.08), (x, 7.78, 1.08), .011, BRASS); rod((x, 7.78, 1.08), (x, 7.78, 1.05), .011, BRASS); lathe(x, 7.975, 1.62, [(.31, 0), (.31, .012)], MIRROR, 72, (math.pi / 2, 0, 0)); lathe(x, 7.98, 1.62, [(.322, 0), (.322, .012)], BRASS, 72, (math.pi / 2, 0, 0))
for x in (8.98, 9.9, 10.82): lathe(x, 7.9, 1.62, [(.001, 0), (.05, .02), (.06, .07), (.05, .12), (.001, .14)], GLOW, 28); rod((x, 7.99, 1.62), (x, 7.9, 1.63), .01, BRASS); light(x, 7.78, 1.69, 7, .06)
lathe(9.9, 7.62, .785, [(.035, 0), (.035, .13), (.012, .14), (.012, .17)], DARKC); lathe(10.72, 7.6, .785, [(.05, 0), (.06, .08), (.03, .15)], CLAY); [leaf((10.72, 7.6, .92), i * 1.2, 1, .22, .04, LEAF2, .8) for i in range(6)]
def tub(x, y, a, b, hgt):
    seg = 72; pr = [(.86, 0), (.9, .04), (.95, .3), (1, .54), (1.0, hgt), (.97, hgt + .008), (.93, hgt - .01), (.88, .34), (.8, .16), (.5, .12), (.01, .12)]; V = []; F = []
    for r, z in pr:
        for k in range(seg): t = k / seg * math.tau; c, s = math.cos(t), math.sin(t); e = .62; V.append((r * a * math.copysign(abs(c) ** e, c), r * b * math.copysign(abs(s) ** e, s), z))
    F = [(i * seg + k, i * seg + (k + 1) % seg, (i + 1) * seg + (k + 1) % seg, (i + 1) * seg + k) for i in range(len(pr) - 1) for k in range(seg)]; me = D.meshes.new("t"); me.from_pydata(V, [], F); me.update(); [setattr(p, "use_smooth", True) for p in me.polygons]; link(me, "tub", WHITE, (x, y, 0))
tub(9.85, 5.12, .84, .38, .57); rod((8.82, 5.05, 0), (8.82, 5.05, .95), .014, BRASS); rod((8.82, 5.05, .95), (9.06, 5.08, .95), .012, BRASS); rod((9.06, 5.08, .95), (9.06, 5.08, .88), .012, BRASS)
box(9.9, 5.12, .585, .16, .84, .022, OAK, .004); lathe(9.9, 5.02, .607, [(.035, 0), (.035, .07)], WHITE); box(9.9, 5.3, .607, .1, .15, .02, mat("bkc", "b8573b", .7), .002)
panel(7.55, 7.55, .012, .85, 0, 2.2, GLASS); [box(7.55, y, 0, .025, .02, 2.2, BLACK, .002) for y in (7.13, 7.97)]; box(7.1, 7.4, .012, .86, 1.16, .02, STONE, .006); rod((6.7, 7.5, 2.1), (7.1, 7.5, 2.1), .011, BRASS); cyl(7.1, 7.5, 2.07, .13, .02, BRASS, 48); rod((6.69, 7.5, 1.0), (6.69, 7.5, 2.1), .011, BRASS)
panel(6.668, 7.4, .012, 1.18, 0, H, ZEL)
for i, z in enumerate((.5, .85, 1.2, 1.55)): rod((6.72, 6.25, z), (6.72, 6.85, z), .012, BRASS)
[rod((6.72, y, .3), (6.72, y, 1.75), .012, BRASS) for y in (6.25, 6.85)]; box(6.75, 6.55, .72, .07, .44, .5, LINEN, .02); box(6.75, 6.55, 1.25, .07, .42, .32, TERRA, .02)
box(8.9, 6.2, .012, 1.2, .75, .018, mat("bathmat", "e9e0d2", 1, bump=1, scale=110), .008); plant(10.65, 6.0 - .02, 0, .8, CLAY, "palm"); lathe(8.4, 5.05, .01, [(.16, 0), (.18, .04), (.19, .3), (.185, .32), (.17, .3)], SAND); [cushion(8.4, 5.05, .2 + i * .09, .28, .2, .09, LINEN, i * .5, puff=.2) for i in range(2)]

art(9.45, 4.585, 1.62, .5, .66, "n", 52); art(10.15, 4.585, 1.62, .5, .66, "n", 60); [rod((10.99, y, 1.7), (10.93, y, 1.72), .012, BRASS) for y in (5.35, 5.55)]; box(10.94, 5.45, .95, .06, .34, .76, LINEN, .03)

# ---------------------------------------------------------------- outside: balcony, roofs of the town, sky
box(5.5, -.9, -.12, 11.6, 1.6, .12, mat("deck", "a89a8a", .8, bump=.2, scale=20), 0)
for i in range(60): rod((-.2 + i * .194, -1.62, 0), (-.2 + i * .194, -1.62, 1.02), .007, BLACK)
box(5.5, -1.62, 1.02, 11.7, .05, .03, BLACK, .004); [plant(x, -1.2, 0, .8, m, k) for x, m, k in ((.4, CLAY, "snake"), (3.4, DARKC, "palm"), (6.9, CLAY, "snake"), (10.7, DARKC, "palm"))]
R2 = random.Random(8); tones = ["d9cdbb", "cbb79c", "e3dbcf", "b9a68f", "c98f6b", "aab2b5"]
for i in range(420):
    a = R2.random() * math.tau; r = 32 + R2.random() ** .7 * 330; x, y = 5 + r * math.cos(a), r * math.sin(a); w, d = 9 + R2.random() * 14, 9 + R2.random() * 12; top = -7 + R2.random() * 7 + (R2.random() ** 9) * 24; c = R2.choice(tones); ro = R2.choice((0, .35, -.3)); box(x, y, -34, w, d, 34 + top, mat("t" + c, c, .9), 0, ro)
    box(x, y, top, w * 1.02, d * 1.02, .5, mat("roof", "8c5b45", .9), 0, ro) if i % 2 else None
    if r < 120:
        W2 = mat("win", "39444c", .15, metal=.2)
        for f in range(5):
            for s in range(int(w // 2.6)):
                for sg in (-1, 1): u = -w / 2 + 1.6 + s * 2.6; v = sg * (d / 2 + .02); box(x + math.cos(ro) * u - math.sin(ro) * v, y + math.sin(ro) * u + math.cos(ro) * v, top - 2.6 - f * 3, 1.1, .06, 1.6, W2, 0, ro)
for i in range(150): a = R2.random() * math.tau; r = 26 + R2.random() * 110; lathe(5 + r * math.cos(a), r * math.sin(a), -16 + R2.random() * 5, [(.3, 0), (2.6, 2), (3.2, 4.5), (2.2, 7), (.01, 8.2)], mat("tree", "4c6b3c", .95, bump=1, scale=1.4, var=.4), 9)
g = box(0, 0, -36, 3000, 3000, 1, mat("ground", "9c9a8c", 1), 0)
W = D.worlds.new("w"); S.world = W; W.use_nodes = True; N, L = W.node_tree.nodes, W.node_tree.links; sky = N.new("ShaderNodeTexSky")
try: sky.sky_type = "MULTIPLE_SCATTERING"
except Exception: pass
sky.sun_elevation = math.radians(33); sky.sun_rotation = math.radians(148); sky.sun_size = math.radians(1.6); sky.sun_intensity = .55; L.new(sky.outputs[0], N["Background"].inputs[0]); N["Background"].inputs[1].default_value = .32
for x0, x1, z0, z1, k in ((.7, 3.2, 0, 2.4, 0), (3.6, 6.1, 0, 2.4, 0), (7.5, 10.3, 0, 2.4, 0), (5.6, 7.1, 1.05, 2.3, 1), (6., 7.2, 1.3, 2.3, 2)):
    l = D.lights.new("portal", "AREA"); l.shape = "RECTANGLE"; l.size = x1 - x0; l.size_y = z1 - z0; l.cycles.is_portal = True; o = D.objects.new("portal", l); S.collection.objects.link(o); m = (x0 + x1) / 2; z = (z0 + z1) / 2
    o.location, o.rotation_euler = [((m, -.14, z), (math.pi / 2, 0, 0)), ((-.14, m, z), (math.pi / 2, 0, -math.pi / 2)), ((11.14, m, z), (math.pi / 2, 0, math.pi / 2))][k]
def soft(x, y, sx, sy, p): l = D.lights.new("fill", "AREA"); l.shape = "RECTANGLE"; l.size = sx; l.size_y = sy; l.energy = p; l.color = (1, .95, .88); o = D.objects.new("fill", l); o.location = (x, y, H - .02); S.collection.objects.link(o); o.visible_camera = False; o.visible_glossy = False
soft(3.2, 2.4, 4, 3, 26); soft(3.2, 6, 4, 2.5, 38); soft(9, 2.2, 3, 3, 22); soft(9, 6.3, 3, 2, 26)

# ---------------------------------------------------------------- camera and render
if __name__ == "__main__":
    room, width, spp, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
    c = D.cameras.new("c"); o = D.objects.new("c", c); S.collection.objects.link(o); S.camera = o; test = room.startswith("test:"); p = room.split(":"); room = p[1] if test else p[0]; x, y = EYES[room]; o.location = (x, y, 1.5); c.clip_end = 3000; c.clip_start = .02
    S.render.engine = "CYCLES"
    if test: o.rotation_euler = (math.radians(86), 0, math.radians(float(p[2]) if len(p) > 2 else 0)); c.angle = math.radians(88); S.render.resolution_x, S.render.resolution_y = width, width * 10 // 16
    else:
        o.rotation_euler = (math.pi / 2, 0, 0); c.type = "PANO"; q = c if hasattr(c, "panorama_type") else c.cycles; q.panorama_type = "EQUIRECTANGULAR"; S.render.resolution_x, S.render.resolution_y = width, width // 2
    k = S.cycles; k.samples = spp; k.use_adaptive_sampling = True; k.adaptive_threshold = .02; k.use_denoising = True; k.denoiser = "OPENIMAGEDENOISE"; k.max_bounces = 9; k.diffuse_bounces = 5; k.transparent_max_bounces = 12; k.sample_clamp_indirect = 6; k.caustics_reflective = k.caustics_refractive = False
    S.view_settings.view_transform = "AgX"; S.view_settings.look = "AgX - Medium High Contrast"; S.view_settings.exposure = float(p[3]) if len(p) > 3 else .0; S.render.image_settings.file_format = "PNG"; S.render.filepath = out; S.render.threads_mode = "AUTO"
    bpy.ops.render.render(write_still=True)
