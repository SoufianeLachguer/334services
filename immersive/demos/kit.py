"""Shared by the scenes drawn with Blender (estate/flat.py, tables/dining.py): materials, furniture shapes, lamps. No outside model or picture. Needs: pip install bpy"""
import bpy, math, random, sys
from mathutils import Vector
random.seed(334)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; D = bpy.data
H = 2.75  # ceiling height, used by the hanging lamps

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

