"""The bowl of the Adrar stadium in Agadir, seen from its stands: builds it at its real size and renders a 360-degree picture from a seat (Blender, Cycles).
Where the sizes come from: outlines of the stands, the track and the pitch from OpenStreetMap (way 91645660, relation 9080492, relation 5734429); heights, aisles, exits and colonnade
measured on a photograph taken from a seat (Cltjames, CC BY-SA 4.0), whose position was solved from the lines of the pitch (error: 2 pixels). Not an official plan.
python adrar.py OUT WIDTH SAMPLES name=x,y,z ...   (metres; x to the east, y to the north, z up from the pitch)"""
import bpy, sys, math, random
import numpy as np
A = sys.argv[1:]; OUT, WIDTH, SPP = A[0], int(A[1]), int(A[2]); VIEWS = [(n, [float(c) for c in v.split(",")]) for n, v in (a.split("=") for a in A[3:])]; TEX = "/tmp/rp/ad/"; SKY = "qwantani_afternoon_puresky"
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; C = bpy.context.collection; random.seed(334); rng = np.random.default_rng(334)

# ---- the curve of the bowl: straights of 84.8 m, half circles at the ends ----
H, R0, MOD = 42.4, 58.5, 21.2                     # half straight, inner radius, one exit every 21.2 m
def at(m, d):                                     # m = position in modules (0..28), d = distance outwards from the inner wall
    m %= 28; r = R0 + d
    if m < 4: return r, -H + m * MOD, 0.
    if m < 14: a = math.radians((m - 4) * 18); return r * math.cos(a), H + r * math.sin(a), a
    if m < 18: return -r, H - (m - 14) * MOD, math.pi
    a = math.radians(180 + (m - 18) * 18); return r * math.cos(a), -H + r * math.sin(a), a
def width(m, d): return MOD if (m % 28) < 4 or 14 <= (m % 28) < 18 else math.radians(18) * (R0 + d)
LOW = [(.6 + i * .85, 1.05 + i * .38) for i in range(14)]          # tread: distance, height
UP = [(13.4 + i * .82, 8.2 + i * .47) for i in range(30)]
END = 13.4 + 30 * .82

# ---- materials ----
def mat(n, col, rough=.8, img=None, scale=.3, spec=.3, noise=0.):
    M = bpy.data.materials.new(n); M.use_nodes = True; t = M.node_tree; b = t.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = rough; b.inputs["Specular IOR Level"].default_value = spec; b.inputs["Base Color"].default_value = (*col, 1)
    if img or noise:
        co = t.nodes.new("ShaderNodeTexCoord"); mp = t.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (scale,) * 3; t.links.new(co.outputs["Object"], mp.inputs[0]); mx = t.nodes.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs[0].default_value = 1; mx.inputs[6].default_value = (*col, 1)
        if img: i = t.nodes.new("ShaderNodeTexImage"); i.image = bpy.data.images.load(TEX + img); i.projection = "BOX"; i.projection_blend = .3; t.links.new(mp.outputs[0], i.inputs[0]); t.links.new(i.outputs[0], mx.inputs[7])
        else: i = t.nodes.new("ShaderNodeTexNoise"); i.inputs["Detail"].default_value = 6; t.links.new(mp.outputs[0], i.inputs[0]); rp = t.nodes.new("ShaderNodeMapRange"); rp.inputs[3].default_value = 1 - noise; rp.inputs[4].default_value = 1 + noise; t.links.new(i.outputs[0], rp.inputs[0]); t.links.new(rp.outputs[0], mx.inputs[7])
        t.links.new(mx.outputs[2], b.inputs["Base Color"])
    return M
conc = mat("concrete", (1.25, 1.2, 1.12), .9, "concrete_wall_008.jpg", .22); step = mat("step", (1.75, 1.68, 1.56), .9, "concrete_wall_008.jpg", .35); white = mat("white", (.78, .77, .74), .7, noise=.09, scale=.5)
seatM = mat("seat", (.012, .19, .085), .42, spec=.5); pink = mat("track", (.36, .115, .09), .95, noise=.22, scale=.8); carpet = mat("carpet", (.035, .13, .065), .95, noise=.14, scale=.4); grey = mat("grey", (.36, .35, .32), .95, noise=.12, scale=.5); line = mat("line", (.86, .86, .84), .8); dark = mat("dark", (.03, .032, .035), .6); steel = mat("steel", (.42, .43, .44), .4); earth = mat("earth", (.42, .31, .21), 1, noise=.3, scale=.05); glass = mat("glass", (.16, .2, .24), .25, spec=.6); roofM = mat("roof", (.8, .79, .76), .6)

# no two seats have aged alike
t = seatM.node_tree; oi = t.nodes.new("ShaderNodeObjectInfo"); hs = t.nodes.new("ShaderNodeHueSaturation"); hs.inputs["Color"].default_value = (.014, .15, .07, 1); a, b = t.nodes.new("ShaderNodeMapRange"), t.nodes.new("ShaderNodeMapRange"); [t.links.new(oi.outputs["Random"], q.inputs[0]) for q in (a, b)]; a.inputs[3].default_value, a.inputs[4].default_value, b.inputs[3].default_value, b.inputs[4].default_value = .72, 1.35, 1.04, .8
t.links.new(a.outputs[0], hs.inputs["Value"]); t.links.new(b.outputs[0], hs.inputs["Saturation"]); t.links.new(hs.outputs[0], t.nodes["Principled BSDF"].inputs["Base Color"])

def mesh(n, v, f, m, smooth=False):
    me = bpy.data.meshes.new(n); me.from_pydata(v, [], f); me.materials.append(m)
    if smooth: me.shade_smooth()
    o = bpy.data.objects.new(n, me); C.objects.link(o); return o
def sweep(n, prof, m, a=0., b=28., k=14):         # a profile (distance, height) drawn along the bowl
    N = max(2, round((b - a) * k)); v, f, q = [], [], len(prof)
    for i in range(N + 1):
        for d, z in prof: x, y, _ = at(a + (b - a) * i / N, d); v.append((x, y, z))
    for i in range(N):
        for j in range(q - 1): p = i * q + j; f.append((p, p + 1, p + q + 1, p + q))
    return mesh(n, v, f, m)
class Boxes:                                      # many small blocks in one mesh
    def __init__(s): s.v, s.f = [], []
    def add(s, x, y, z, a, dx, dy, dz):           # centre of the base, turned by a; dx goes outwards
        c, w, k = math.cos(a), math.sin(a), len(s.v)
        for u, t, h in ((-1, -1, 0), (1, -1, 0), (1, 1, 0), (-1, 1, 0), (-1, -1, 1), (1, -1, 1), (1, 1, 1), (-1, 1, 1)): p, q = u * dx / 2, t * dy / 2; s.v.append((x + p * c - q * w, y + p * w + q * c, z + h * dz))
        s.f += [tuple(k + i for i in g) for g in ((0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7))]
    def out(s, n, m): return mesh(n, s.v, s.f, m)

# ---- stands ----
def terrace(rows, front): p = [front]; [p.extend([(d - .42 if i == 0 else rows[i][0] - .42, z)]) if i == 0 else p.extend([(d - .42, rows[i - 1][1]), (d - .42, z)]) for i, (d, z) in enumerate(rows)]; return p
sweep("low", terrace(LOW, (.18, 1.05)) + [(12.6, LOW[-1][1])], conc); sweep("up", terrace(UP, (12.98, 8.2)) + [(END + 2.6, UP[-1][1])], conc)
sweep("wall", [(0, -.4), (0, 1.75), (.18, 1.75), (.18, 1.05)], white); sweep("lip", [(13., 7.2), (12.75, 7.2), (12.75, 9.0), (12.95, 9.0), (12.95, 8.2)], white); sweep("under", [(13., 7.2), (17, 7.2), (17, 5.6), (12.2, 5.6)], conc); sweep("back", [(17, 7.2), (17, 5.6)], dark)
sweep("rim", [(END + 2.6, UP[-1][1] + 2.6), (END + 1.6, UP[-1][1] + 2.6), (END + 1.6, UP[-1][1] + 3.1), (END + 2.6, UP[-1][1] + 3.1), (END + 2.6, UP[-1][1] + 2.6)], white); sweep("rimrail", [(END + 2.6, UP[-1][1]), (END + 2.6, UP[-1][1] + 1.05), (END + 2.5, UP[-1][1] + 1.05)], white); sweep("slope", [(END + 2.6, UP[-1][1]), (66, 3)], conc, k=6)
col, por, hole, stp, rail = Boxes(), Boxes(), Boxes(), Boxes(), Boxes()
for i in range(28 * 4): x, y, a = at(i / 4 + .125, END + 2.1); col.add(x, y, UP[-1][1], a, 1., .55, 2.7); x, y, a = at(i / 4 + .125, 12.6); col.add(x, y, 5.5, a, .4, .45, 1.8)
XA = 2.75                                         # an exit is 5.5 m wide, with an aisle on each side
for i in range(28):
    m = i + .5; x, y, a = at(m, 15.6)
    por.add(*at(m, 17.6)[:2], 8.2, a, .25, 5., 2.9); [por.add(*at(m + s * 2.4 / width(m, 15.5), 15.5)[:2], 8.2, a, 4.4, .25, 2.) for s in (-1, 1)]; hole.add(*at(m, 17.44)[:2], 8.25, a, .1, 4.4, 2.3)
    for s in (-1, 1):
        for d, z in UP: w = width(m, d); q = at(m + s * (XA + .55) / w, d); stp.add(q[0] - .21 * math.cos(q[2]), q[1] - .21 * math.sin(q[2]), z - .001, q[2], .42, 1.1, .27); 
        for d, z in UP[8::7]: w = width(m, d); q = at(m + s * (XA + .55) / w, d); rail.add(q[0], q[1], z + .85, q[2], 1.6, .05, .05); rail.add(q[0], q[1], z, q[2], .05, .05, .9)
    for d, z in LOW: q = at(i, d); stp.add(q[0] - .21 * math.cos(q[2]), q[1] - .21 * math.sin(q[2]), z, q[2], .42, 1.2, .19)
col.out("cols", white); por.out("exits", white); hole.out("holes", dark); stp.out("steps", step); rail.out("rails", steel)
for h in (.35, .7, 1.05): sweep("r", [(.05, 1.73 + h * .6), (.05, 1.79 + h * .6), (.11, 1.79 + h * .6)], steel)
P = Boxes(); [P.add(*at(j / 8, .08)[:2], 1.75, at(j / 8, 0)[2], .06, .06, .65) for j in range(224)]; P.out("posts", steel)

# ---- one seat, then all of them ----
prof = [(-.21, .40), (-.20, .435), (-.12, .43), (0, .415), (.12, .42), (.175, .45), (.20, .52), (.215, .62), (.235, .72), (.25, .79), (.262, .80)]; v, f = [], []; NW = 9
for i, (d, z) in enumerate(prof):
    for j in range(NW): t = j / (NW - 1) * 2 - 1; k = min(1., max(0., (z - .45) / .3)); e = t ** 4; v.append((d - e * .035 * k, t * (.215 - .03 * (i in (0, len(prof) - 1))), z + e * .035 * (1 - k)))
for i in range(len(prof) - 1):
    for j in range(NW - 1): p = i * NW + j; f.append((p, p + 1, p + NW + 1, p + NW))
so = mesh("seat", v, f, seatM, True); mo = so.modifiers.new("s", "SOLIDIFY"); mo.thickness = .014; mo = so.modifiers.new("b", "SUBSURF"); mo.levels = mo.render_levels = 1
leg = Boxes(); leg.add(.05, 0, 0, 0, .045, .045, .4); leg.add(.05, 0, .36, 0, .05, .34, .045); lo = leg.out("leg", dark); lo.select_set(True); so.select_set(True); bpy.context.view_layer.objects.active = so; bpy.ops.object.convert(target="MESH"); bpy.ops.object.join(); so.hide_render = True; so.location = (0, 0, -50)
pts, rot = [], []
for i in range(28):
    for tier, rows in (("u", UP), ("l", LOW)):
        for r, (d, z) in enumerate(rows):
            w = width(i, d)
            if tier == "u": spans = [(XA + 1.15 - w / 2 + w / 2, w - XA - 1.15)]; spans = [(w / 2 + XA + 1.12, w * 1.5 - XA - 1.12)] + ([(w / 2 - XA + .02, w / 2 + XA - .02)] if d > 18 else [])
            else: spans = [(.7, w - .7)]
            for a, b in spans:
                n = int((b - a) / .5)
                for k in range(n): x, y, g = at(i + (a + (b - a - n * .5) / 2 + (k + .5) * .5) / w, d + .02); pts.append((x, y, z)); rot.append(g)
print("seats", len(pts))
def seats(eye, near=.33):
    P, G = np.array(pts), np.array(rot); D = np.hypot(P[:, 0] - eye[0], P[:, 1] - eye[1]) + 9 * (np.abs(P[:, 2] - eye[2] + 1.2) > .3); keep = D > near
    me = bpy.data.meshes.new("pts"); me.from_pydata(P[keep].tolist(), [], []); at_ = me.attributes.new("rot", "FLOAT_VECTOR", "POINT"); r = np.zeros((keep.sum(), 3), "f"); r[:, 2] = G[keep]; at_.data.foreach_set("vector", r.ravel()); o = bpy.data.objects.new("pts", me); C.objects.link(o)
    g = bpy.data.node_groups.new("g", "GeometryNodeTree"); g.interface.new_socket("Geometry", in_out="INPUT", socket_type="NodeSocketGeometry"); g.interface.new_socket("Geometry", in_out="OUTPUT", socket_type="NodeSocketGeometry"); n, l = g.nodes, g.links
    i, u, p, oi, na = (n.new(t) for t in ("NodeGroupInput", "NodeGroupOutput", "GeometryNodeInstanceOnPoints", "GeometryNodeObjectInfo", "GeometryNodeInputNamedAttribute")); oi.inputs[0].default_value = so; oi.inputs["As Instance"].default_value = True; na.data_type = "FLOAT_VECTOR"; na.inputs[0].default_value = "rot"
    e2r = n.new("FunctionNodeEulerToRotation"); l.new(na.outputs[0], e2r.inputs[0]); l.new(i.outputs[0], p.inputs["Points"]); l.new(oi.outputs["Geometry"], p.inputs["Instance"]); l.new(e2r.outputs[0], p.inputs["Rotation"]); l.new(p.outputs[0], u.inputs[0]); o.modifiers.new("i", "NODES").node_group = g; return o

# ---- pitch, track ----
def ring(n, r1, r2, z, m, h=H, k=48):
    v, f = [], []
    for s, y0 in ((0, h), (1, -h)):
        for i in range(k + 1): a = math.pi * (i / k + s); [v.append((r * math.cos(a), y0 + r * math.sin(a), z)) for r in (r1, r2)]
    n2 = len(v) // 2; f = [(2 * i, 2 * i + 1, 2 * ((i + 1) % n2) + 1, 2 * ((i + 1) % n2)) for i in range(n2)]; return mesh(n, v, f, m)
ring("ground", 46.6, 58.6, -.02, grey); ring("track", 36.8, 46.6, -.015, pink); [ring("l", 36.8 + i * 1.22 - .025, 36.8 + i * 1.22 + .025, -.008, line) for i in range(9)]
ring("car", .01, 36.8, -.02, carpet)
def rect(n, x0, y0, x1, y1, z, m): return mesh(n, [(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)], [(0, 1, 2, 3)], m)
G = bpy.data.materials.new("grass"); G.use_nodes = True; t = G.node_tree; b = t.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = .9; b.inputs["Specular IOR Level"].default_value = .15; co = t.nodes.new("ShaderNodeTexCoord"); sx = t.nodes.new("ShaderNodeSeparateXYZ"); t.links.new(co.outputs["Object"], sx.inputs[0])
def math_(op, a, b_=None): m = t.nodes.new("ShaderNodeMath"); m.operation = op; [t.links.new(q, m.inputs[i]) if hasattr(q, "links") else setattr(m.inputs[i], "default_value", q) for i, q in enumerate((a, b_)) if q is not None]; return m.outputs[0]
def noise(sc, det): q = t.nodes.new("ShaderNodeTexNoise"); q.inputs["Scale"].default_value = sc; q.inputs["Detail"].default_value = det; t.links.new(co.outputs["Object"], q.inputs[0]); return q.outputs[0]
wob = math_("MULTIPLY", math_("SUBTRACT", noise(.8, 4), .5), .5); band = math_("GREATER_THAN", math_("SINE", math_("MULTIPLY", math_("ADD", sx.outputs[1], wob), math.pi / 5.25)), 0)   # mown bands of 5.25 m, as in the photograph
val = math_("ADD", math_("MULTIPLY", band, .2), math_("ADD", math_("MULTIPLY", noise(.12, 5), .5), math_("MULTIPLY", noise(14, 9), .95))); cr = t.nodes.new("ShaderNodeValToRGB"); cr.color_ramp.elements[0].position = .3; cr.color_ramp.elements[0].color = (.026, .056, .016, 1); cr.color_ramp.elements[1].position = 1.; cr.color_ramp.elements[1].color = (.115, .165, .058, 1); t.links.new(val, cr.inputs[0]); t.links.new(cr.outputs[0], b.inputs["Base Color"])
bp = t.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = .5; bp.inputs["Distance"].default_value = .03; t.links.new(noise(30, 6), bp.inputs["Height"]); t.links.new(bp.outputs[0], b.inputs["Normal"])
rect("pitch", -36.2, -54.9, 36.2, 54.9, 0, G); X, Y, W, Zl = 34, 52.5, .12, .012
def ln(x0, y0, x1, y1): rect("ln", min(x0, x1) - W / 2, min(y0, y1) - W / 2, max(x0, x1) + W / 2, max(y0, y1) + W / 2, Zl, line)
def arc(cx, cy, r, a0, a1, k=48):
    v = []; [v.extend([(cx + q * math.cos(a0 + (a1 - a0) * i / k), cy + q * math.sin(a0 + (a1 - a0) * i / k), Zl) for q in (r - W / 2, r + W / 2)]) for i in range(k + 1)]; mesh("arc", v, [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(k)], line)
for s in (-1, 1):
    ln(s * X, -Y, s * X, Y); ln(-X, s * Y, X, s * Y)
    for w, d in ((20.16, 16.5), (9.16, 5.5)): ln(-w, s * (Y - d), w, s * (Y - d)); [ln(q * w, s * Y, q * w, s * (Y - d)) for q in (-1, 1)]
    arc(0, s * (Y - 11), .1, 0, 2 * math.pi); u = math.acos(5.5 / 9.15); arc(0, s * (Y - 11), 9.15, -s * math.pi / 2 - u, -s * math.pi / 2 + u)
    [arc(q * X, s * Y, 1, *((math.pi if q > 0 else math.pi * 1.5) if s > 0 else (math.pi / 2 if q > 0 else 0),) * 2) if 0 else None for q in (-1, 1)]
    g = Boxes(); [g.add(q * 3.72, s * (Y + .06), 0, 0, .12, .12, 2.5) for q in (-1, 1)]; g.add(0, s * (Y + .06), 2.44, 0, 7.56, .12, .12); [g.add(q * 3.72, s * (Y + 2), 0, 0, .05, .05, 1.9) for q in (-1, 1)]
    for i in range(38): g.add(-3.7 + i * .2, s * (Y + 2), 0, 0, .012, .012, 2.0)
    for i in range(11): g.add(0, s * (Y + 2), i * .2, 0, 7.4, .012, .012)
    g.out("goal", line); fl = Boxes(); [fl.add(q * X, s * Y, 0, 0, .04, .04, 1.5) for q in (-1, 1)]; fl.out("flags", line)
ln(-X, 0, X, 0); arc(0, 0, 9.15, 0, 2 * math.pi, 96); arc(0, 0, .12, 0, 2 * math.pi)
du = Boxes(); [(du.add(-40.6, s * 14, .1, 0, .08, 9, 2.1), du.add(-39.9, s * 14, 2.15, 0, 1.6, 9, .07), [du.add(-39.9, s * 14 + q * 4.5, .1, 0, 1.4, .06, 2.05) for q in (-1, 1)]) for s in (-1, 1)]; du.out("dugouts", glass); du = Boxes(); [[du.add(-40, s * 14 - 4.1 + i * .55, .3, 0, .45, .45, .75) for i in range(16)] for s in (-1, 1)]; du.out("bench", dark)

# ---- roof of the west stand, light towers, land around ----
RX, RZ = -72.5, 30.; v = [(RX, -58, RZ), (RX, 58, RZ), (-103, 58, 27.6), (-103, -58, 27.6)]; r = mesh("roof", v, [(0, 1, 2, 3)], roofM); q = r.modifiers.new("s", "SOLIDIFY"); q.thickness = .5; tr = Boxes()
for j in range(12):
    y = -53 * 1.03 + j * 53 * 2.06 / 11; k = len(tr.v); tr.v += [(RX + .4, y - .15, RZ - .75), (RX + .4, y + .15, RZ - .75), (-102, y + .15, 25.2), (-102, y - .15, 25.2), (RX + .4, y - .15, RZ - .3), (RX + .4, y + .15, RZ - .3), (-102, y + .15, 27.6), (-102, y - .15, 27.6)]; tr.f += [tuple(k + i for i in g) for g in ((0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7))]; tr.add(-101.6, y, 23, 0, .7, .5, 4.6)
tr.out("trusses", white); L = Boxes(); tw = Boxes(); lamp = bpy.data.materials.new("lamp"); lamp.use_nodes = True; lamp.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (.9, .92, .95, 1)
for sx_, sy in ((1, 1), (1, -1), (-1, 1), (-1, -1)):
    x, y = sx_ * 93, sy * 80; a = math.atan2(-y, -x); tw.add(x, y, 5, a, 3.2, 7.2, 52)
    for i in range(6):
        for j in range(7): q = -2.7 + i * 1.08; L.add(x + 1.75 * math.cos(a) - q * math.sin(a), y + 1.75 * math.sin(a) + q * math.cos(a), 46 + j * 1.45, a, .4, .8, 1.05)
tw.out("towers", white); L.out("lamps", lamp); mesh("land", [(-3e3, -3e3, 3), (3e3, -3e3, 3), (3e3, 3e3, 3), (-3e3, 3e3, 3), (-124, -160, 3), (124, -160, 3), (124, 160, 3), (-124, 160, 3)], [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], earth)

# ---- light: a real sky, afternoon sun from the south-west ----
w = bpy.data.worlds.new("w"); S.world = w; w.use_nodes = True; t = w.node_tree; e = t.nodes.new("ShaderNodeTexEnvironment"); e.image = bpy.data.images.load(TEX + "" + SKY + ".hdr"); mp = t.nodes.new("ShaderNodeMapping"); co = t.nodes.new("ShaderNodeTexCoord"); t.links.new(co.outputs["Generated"], mp.inputs[0]); t.links.new(mp.outputs[0], e.inputs[0]); t.links.new(e.outputs[0], t.nodes["Background"].inputs[0])
im = e.image; px = np.empty(im.size[0] * im.size[1] * 4, "f"); im.pixels.foreach_get(px); lum = px.reshape(im.size[1], im.size[0], 4)[..., 1]; su = np.unravel_index(lum.argmax(), lum.shape); az = math.pi - (su[1] / im.size[0]) * 2 * math.pi; mp.inputs["Rotation"].default_value = (0, 0, az - math.radians(215)); t.nodes["Background"].inputs[1].default_value = .85
S.render.engine = "CYCLES"; y = S.cycles; y.device = "CPU"; y.samples = SPP; y.use_adaptive_sampling = True; y.adaptive_threshold = .04; y.use_denoising = True; y.denoiser = "OPENIMAGEDENOISE"; y.max_bounces = 5; y.diffuse_bounces = 3; y.glossy_bounces = 2; y.caustics_reflective = False; y.sample_clamp_indirect = 4; S.render.use_persistent_data = True; S.view_settings.view_transform = "AgX"; S.view_settings.look = "AgX - Medium High Contrast"; S.view_settings.exposure = .1
cam = bpy.data.cameras.new("c"); co = bpy.data.objects.new("c", cam); C.objects.link(co); S.camera = co; cam.clip_start = .03; cam.clip_end = 5000; S.render.image_settings.file_format = "PNG"
import mathutils, time
if __name__ == "__main__":
    for n, eye in VIEWS:
        o = seats(eye, 1.6 if n.startswith("cmp") else .33); T0 = time.time(); co.location = eye
        if n.startswith("cmp"):    # the same framing as the reference photograph
            q = np.load(TEX + "cam.npy"); a, b_, c = q[3:6]; f_ = np.array([math.cos(a) * math.cos(b_), math.sin(a) * math.cos(b_), math.sin(b_)]); r_ = np.array([math.sin(a), -math.cos(a), 0]); u_ = np.cross(r_, f_); r2 = math.cos(c) * r_ + math.sin(c) * u_; u2 = -math.sin(c) * r_ + math.cos(c) * u_
            co.matrix_world = mathutils.Matrix([[r2[i], u2[i], -f_[i], eye[i]] for i in range(3)] + [[0, 0, 0, 1]]); cam.type = "PERSP"; cam.angle = 2 * math.atan(480 / q[6]); S.render.resolution_x, S.render.resolution_y = WIDTH, WIDTH * 3 // 4
        else: cam.type = "PANO"; cam.panorama_type = "EQUIRECTANGULAR"; co.rotation_euler = (math.pi / 2, 0, math.atan2(-eye[1], -eye[0]) - math.pi / 2); S.render.resolution_x, S.render.resolution_y = WIDTH, WIDTH // 2
        S.render.filepath = f"{OUT}/{n}.png"; bpy.ops.render.render(write_still=True); print(n, round(time.time() - T0), "s"); bpy.data.objects.remove(o)
