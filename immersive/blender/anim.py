import bpy, bmesh, math, sys, json
from mathutils import Vector
# usage: python anim.py W H SPP OUTDIR first last step
W,H,SPP=map(int,sys.argv[1:4]); OUT=sys.argv[4]; F0,F1,FS=map(int,sys.argv[5:8])
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; C=bpy.context.collection
def lin(h):
    h=h.lstrip('#'); r=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in r)+(1,)
def mat(n,c,metal=0,rough=.5,coat=0,noise=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=lin(c); b.inputs['Metallic'].default_value=metal; b.inputs['Roughness'].default_value=rough
    b.inputs['Coat Weight'].default_value=coat
    if noise:
        t=m.node_tree.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=9; t.inputs['Detail'].default_value=8
        bp=m.node_tree.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=noise; bp.inputs['Distance'].default_value=.02
        m.node_tree.links.new(t.outputs[0],bp.inputs['Height']); m.node_tree.links.new(bp.outputs[0],b.inputs['Normal'])
    return m
NAVY=mat('navy','#22394c',0,.9); CREAM=mat('cream','#e9e4e0',0,.6,0,.15); CORAL=mat('coral','#fc563c',0,.45,0,.08)
ALU=mat('alu','#c9ccce',1,.3); TI=mat('ti','#8b8f93',1,.28); BLK=mat('blk','#07090b',0,.12,.6); KEY=mat('key','#0b0d10',0,.5); WELL=mat('well','#050607',0,.6)
def screen(img,strength=1.25):
    m=bpy.data.materials.new('scr'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(img)
    b.inputs['Base Color'].default_value=(0,0,0,1); b.inputs['Roughness'].default_value=.08
    nt.links.new(t.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=strength; return m
def outline(w,h,r,n=12):
    P=[]
    for cx,cy,a in ((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(n+1):
            t=math.radians(a+90*i/n); P.append((cx+r*math.cos(t),cy+r*math.sin(t)))
    return P
def slab(name,w,h,d,r,m,bev=0,parent=None,loc=(0,0,0),uv=False):
    """rounded rectangle in XY, extruded along +Z from loc"""
    bm=bmesh.new(); vs=[bm.verts.new((x,y,0)) for x,y in outline(w,h,r)]; f=bm.faces.new(vs)
    if uv:
        l=bm.loops.layers.uv.new('uv')
        for lp in f.loops: lp[l].uv=(lp.vert.co.x/w+.5,lp.vert.co.y/h+.5)
    if d:
        e=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,vec=(0,0,d),verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    if uv and f.normal.z<0: f.normal_flip()
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new(name,me); C.objects.link(o); me.materials.append(m); o.location=loc
    if bev:
        b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=4; b.limit_method='ANGLE'; b.angle_limit=math.radians(50)
        for p in me.polygons: p.use_smooth=True
        o.modifiers.new('n','WEIGHTED_NORMAL')
    if parent: o.parent=parent
    return o
def empty(loc=(0,0,0),rot=(0,0,0),parent=None):
    e=bpy.data.objects.new('e',None); C.objects.link(e); e.location=loc; e.rotation_euler=[math.radians(a) for a in rot]
    if parent: e.parent=parent
    return e
def cyl(r,h,loc,m,v=96,bev=.02):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,vertices=v,location=(loc[0],loc[1],loc[2]+h/2)); o=bpy.context.object; o.data.materials.append(m)
    b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=4; b.limit_method='ANGLE'
    for p in o.data.polygons: p.use_smooth=True
    o.modifiers.new('n','WEIGHTED_NORMAL'); return o
def ball(r,loc,m):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=96,ring_count=48,location=(loc[0],loc[1],loc[2]+r)); o=bpy.context.object; o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth=True
    return o
def arch(w,h,d,loc,m,hole=None):
    """solid arch standing on the floor, facing -Y"""
    n=48; P=[(-w/2,0),(w/2,0)]+[(w/2*math.cos(math.pi*i/n),h-w/2+w/2*math.sin(math.pi*i/n)) for i in range(n+1)]
    bm=bmesh.new(); f=bm.faces.new([bm.verts.new((x,0,z)) for x,z in P]); e=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,vec=(0,d,0),verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    me=bpy.data.meshes.new('arch'); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('arch',me); C.objects.link(o); o.location=loc; me.materials.append(m)
    b=o.modifiers.new('b','BEVEL'); b.width=.03; b.segments=3; b.limit_method='ANGLE'; b.angle_limit=math.radians(40); return o
def area(loc,target,size,power,col='#ffffff',sy=None):
    l=bpy.data.lights.new('l','AREA'); l.size=size; l.energy=power; l.color=lin(col)[:3]
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('l',l); C.objects.link(o); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def camera(loc,target,lens,dof=None,f=4):
    c=bpy.data.cameras.new('c'); c.lens=lens; o=bpy.data.objects.new('c',c); C.objects.link(o); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); S.camera=o
    if dof: c.dof.use_dof=True; c.dof.focus_distance=dof; c.dof.aperture_fstop=f
    return o

# ---------------------------------------------------------------- the 334 automation line, seamless loop
# four kinds of work come in on the left (e-mail, spreadsheet, invoice, request), the robot arm feeds the machine, finished work comes out on the right
FPS=24; P=3.0; N=4; LOOP=P*N; NF=int(FPS*LOOP)
BZ=.86                                   # height of the belt surface
XP,XB,XI,XO,XR,XE=-4.05,-2.35,-.98,1.05,2.55,5.0   # inbox, belt drop, machine in, machine out, card rises, outbox
def emi(n,c,s):
    m=mat(n,c); b=m.node_tree.nodes['Principled BSDF']; b.inputs['Emission Color'].default_value=lin(c); b.inputs['Emission Strength'].default_value=s; return m
DARK=mat('dark','#122230',0,.5); STEEL=mat('steel','#33506a',.2,.4); INK=mat('ink','#33506a',0,.6); PAPER=mat('paper','#f3efec',0,.65); SOFT=mat('soft','#c9c3be',0,.7); GLOW=emi('glow','#fc563c',1.6); GLC=emi('glc','#f3efec',1.5); SCR=mat('scr0','#0b1722',0,.18,.5)
sm=lambda x:(lambda t:t*t*(3-2*t))(min(1,max(0,x)))
def seg(t,a,b): return sm((t-a)/(b-a))
def box(w,d,h,r,m,loc,parent=None,bev=.03):      # box standing on loc
    return slab('b',w,d,h,r,m,bev,parent,loc)
def bar(x,z,w,h,m,parent,y=-.045,d=.02,r=None): # flat detail on the front (-Y) of an upright card, centred on x,z
    o=slab('d',w,h,d,min(w,h)*.49 if r is None else r,m,0,parent,(x,y,z)); o.rotation_euler=(math.pi/2,0,0); return o
def line(x0,z0,x1,z1,t,m,parent,y=-.045,d=.02):
    L=math.hypot(x1-x0,z1-z0); o=slab('l',L+t,t,d,t*.49,m,0,parent,((x0+x1)/2,y,(z0+z1)/2)); o.rotation_euler=(math.pi/2,-math.atan2(z1-z0,x1-x0),0); return o
def card(w,h,m,parent,r=.08,z=0): o=slab('c',w,h,.07,r,m,.012,parent,(0,.035,z+h/2)); o.rotation_euler=(math.pi/2,0,0); return o
def check(x,z,s,parent,y=-.05):
    e=empty((x,y,z),(0,0,0),parent); o=slab('k',s,s,.05,s*.49,CORAL,.008,e,(0,0,0)); o.rotation_euler=(math.pi/2,0,0)
    line(-.2*s,0,-.05*s,-.16*s,.09*s,PAPER,e,-.055); line(-.05*s,-.16*s,.23*s,.17*s,.09*s,PAPER,e,-.058); return e
def item_in(k):
    R=empty()
    if k==0:   # envelope with a notification
        card(1.15,.78,PAPER,R); line(-.5,.68,0,.33,.035,INK,R); line(0,.33,.5,.68,.035,INK,R); bar(.52,.74,.24,.24,GLOW,R,-.05,.05)
    if k==1:   # spreadsheet with wrong cells
        card(1.15,.86,PAPER,R,.05); bar(0,.77,1.15,.14,STEEL,R,-.045,.02,.03)
        for a in range(4):
            for b in range(4): bar(-.42+a*.28,.61-b*.165,.24,.125,CORAL if (a,b) in((2,1),(1,3),(3,2)) else SOFT,R,-.045,.02,.015)
    if k==2:   # invoice, crumpled corner
        card(.82,1.02,PAPER,R,.04); bar(-.2,.88,.26,.1,CORAL,R)
        for b,wd in enumerate((.6,.5,.6,.42)): bar(-.3+wd/2,.7-b*.12,wd,.045,INK,R)
        bar(.17,.15,.3,.09,INK,R)
    if k==3:   # request bubble
        card(1.05,.66,CORAL,R,.26,.16); t=slab('t',.2,.2,.07,.03,CORAL,.01,R,(-.28,.035,.17)); t.rotation_euler=(math.pi/2,math.pi/4,0)
        for a in(-.24,0,.24): bar(a,.49,.13,.13,PAPER,R)
    return R
def item_out(k):
    R=empty(); A=[]
    if k==0:   # conversation answered
        card(1.5,1.1,PAPER,R,.12); bar(-.26,.84,.8,.24,SOFT,R,-.045,.02,.1); bar(.18,.5,.96,.3,CORAL,R,-.045,.03,.12); bar(.18,.55,.7,.045,PAPER,R,-.08); bar(.06,.45,.46,.045,PAPER,R,-.08); bar(-.36,.19,.5,.08,SOFT,R)
    if k==1:   # live dashboard
        card(1.6,1.15,PAPER,R,.1); bar(-.42,.99,.55,.08,INK,R)
        for a,hh in enumerate((.3,.46,.38,.6,.74)):
            o=slab('g',.18,hh,.05,.03,CORAL if a==4 else STEEL,0,R,(-.52+a*.26,-.04,.12)); o.data.transform(__import__('mathutils').Matrix.Translation((0,hh/2,0))); o.rotation_euler=(math.pi/2,0,0); A.append(o)
    if k==2:   # invoice entered and checked
        card(1.05,1.25,PAPER,R,.08); bar(-.24,1.08,.34,.11,CORAL,R)
        for b in range(4): bar(-.18,.88-b*.17,.5,.055,INK,R); bar(.31,.88-b*.17,.2,.055,SOFT,R)
        bar(0,.18,.8,.13,STEEL,R,-.045,.02,.04)
    if k==3:   # appointment booked
        card(1.35,1.2,PAPER,R,.1); bar(0,1.07,1.35,.26,CORAL,R,-.045,.03,.08); bar(-.36,1.24,.07,.2,INK,R,-.06); bar(.36,1.24,.07,.2,INK,R,-.06)
        for a in range(5):
            for b in range(4): bar(-.48+a*.24,.78-b*.19,.15,.12,GLOW if (a,b)==(3,1) else SOFT,R,-.045,.02,.03)
    A.append(check({0:.68,1:.74,2:.48,3:.62}[k],{0:1.04,1:1.08,2:1.18,3:.12}[k],.36,R,-.07)); return R,A
# belt
box(8.6,1.5,.16,.2,CREAM,(.75,0,BZ-.2)); box(8.4,1.12,.05,.05,DARK,(.75,0,BZ-.045),None,.01)
for x in(-3.0,-1.7,1.7,4.4): box(.22,1.0,BZ-.2,.05,STEEL,(x,0,0))
SL=[box(.05,1.1,.012,.02,STEEL,(0,0,BZ+.004),None,.004) for _ in range(21)]; SP=8.2/21
# inbox tray (hides the start) and outbox (hides the end)
def tray(x,m,w=1.6,h=1.0):
    for y in(-.62,.62): box(w,.09,h,.03,m,(x,y,.0))
    for a in(-w/2,w/2): box(.09,1.3,h,.03,m,(x+a,0,.0))
    box(w,1.2,.05,.02,DARK,(x,0,.3))
tray(XP-.55,STEEL,1.7,1.12); bar(XP-.55,.6,.9,.2,CREAM,None,-.67,.03,.05)
tray(XE+.75,CORAL,1.75,1.32); check(XE+.75,.72,.5,None,-.7)
# the pile of work waiting in the inbox
for i,(x,y,a,hh) in enumerate(((-.55,.3,-13,.62),(-.12,.42,7,.8),(.42,.34,16,.6),(.12,.2,-6,.42))):
    e=empty((XP-.55+x,y,.45+hh-.5),(-6,a,0)); card(.8,1.0,PAPER if i!=1 else SOFT,e,.04)
    for b in range(5): bar(-.05,.86-b*.13,.55-.1*(b%2),.045,INK if b else CORAL,e)
# machine with chevron eyes
M=empty((0,0,BZ-.2)); box(2.0,1.75,1.95,.3,CREAM,(0,0,0),M,.09); box(2.16,1.9,.18,.32,CORAL,(0,0,0),M,.05); s=slab('scr',1.55,.95,.05,.2,SCR,.02,M,(0,-.86,1.2)); s.rotation_euler=(math.pi/2,0,0)
for x in(-1.0,1.0): o=box(.08,1.2,1.32,.03,DARK,(x,0,.18),M,.01)
E=empty((0,-.93,1.2),(0,0,0),M); EL=empty((-.3,0,0),(0,0,0),E); ER=empty((.3,0,0),(0,0,0),E)
line(.1,.2,-.1,0,.085,GLC,EL,0); line(-.1,0,.1,-.2,.085,GLC,EL,0); line(-.1,.2,.1,0,.085,GLOW,ER,0); line(.1,0,-.1,-.2,.085,GLOW,ER,0)
DOT=[bar(-.24+i*.16,.4,.09,.09,GLOW,M,-.875,.05) for i in range(4)]
ANT=empty((0,0,1.95),(0,0,0),M); cyl(.05,.34,(0,0,0),STEEL).parent=ANT; b=ball(.13,(0,0,.32),GLOW); b.parent=ANT
RING=empty((0,0,2.0),(0,0,0),M)
bpy.ops.mesh.primitive_torus_add(major_radius=.5,minor_radius=.05,major_segments=64,minor_segments=16); o=bpy.context.object; o.data.materials.append(CORAL); o.parent=RING; o.location=(0,0,.12)
for i in range(3): b=ball(.1,(.5*math.cos(i*2.094),.5*math.sin(i*2.094),.02),CREAM); b.parent=RING
# robot arm behind the belt, working in the plane y=0.95 with a wrist reaching forward
AX,AZ=-3.35,.55; L1,L2=1.55,1.5; AY=1.05
cyl(.48,.55,(AX,AY,0),STEEL); cyl(.36,.12,(AX,AY,.5),CORAL)
def limb(L,w,m):
    e=empty(); o=slab('a',w,L+w,.3,w*.49,m,.03,e,(0,0,0)); o.data.transform(__import__('mathutils').Matrix.Translation((0,L/2,0))); o.rotation_euler=(math.pi/2,0,0); o.location=(0,.15,0)
    for z in(0,L):
        c=cyl(w*.33,.36,(0,0,0),CORAL,48,.01); c.parent=e; c.rotation_euler=(math.pi/2,0,0); c.location=(0,.19,z)
        c.data.transform(__import__('mathutils').Matrix.Translation((0,0,0)))
    return e
A1=limb(L1,.34,CREAM); A2=limb(L2,.27,CREAM); G=empty(); g=box(.16,1.05,.12,.04,STEEL,(0,.5,0),G,.02); box(.5,.2,.1,.04,CORAL,(0,0,-.08),G,.02)
for a in(-.2,.2): box(.06,.16,.2,.02,STEEL,(a,0,-.26),G,.01)
IN=[item_in(k) for k in range(N)]; OT=[item_out(k) for k in range(N)]
HI=[.78,.86,1.02,.82]
def put(o,x,z,y=0,s=1,rz=0,ry=0,show=True):
    o.location=(x,y,z) if show else (0,0,-30); o.scale=(s,s,s); o.rotation_euler=(0,math.radians(ry),math.radians(rz))
def wrist(u):   # gripper path over one period, u in [0,P): lift out of the inbox, carry, drop on the belt, come back
    W_=[(0,XP-.55,2.0),(.45,XP-.55,1.02),(.62,XP-.55,1.02),(1.15,XP-.4,2.35),(1.75,XB,2.35),(2.05,XB,1.86),(2.2,XB,1.86),(2.5,XB-.2,2.3),(3.0,XP-.55,2.0)]
    for (a,x0,z0),(b,x1,z1) in zip(W_,W_[1:]):
        if u<=b: q=sm((u-a)/(b-a)); return x0+(x1-x0)*q,z0+(z1-z0)*q
    return W_[-1][1:]
def frame(f):
    t=(f/FPS)%LOOP; V=(XI-XB)/1.25
    for i,o in enumerate(SL): o.location.x=-3.35+((i*SP+t*V)%8.2)
    ux=t%P; gx,gz=wrist(ux); G.location=(gx,0,gz)
    # two-link arm: shoulder at (AX,AZ), wrist at the gripper
    dx,dz=gx-AX,gz+.06-AZ; D=min(L1+L2-.01,math.hypot(dx,dz)); a=math.atan2(dx,dz); c=math.acos(max(-1,min(1,(L1*L1+D*D-L2*L2)/(2*L1*D)))); side=1
    a1=a+side*c; ex,ez=AX+L1*math.sin(a1),AZ+L1*math.cos(a1); a2=math.atan2(gx-ex,gz+.06-ez)
    A1.location=(AX,AY,AZ); A1.rotation_euler=(0,a1,0); A2.location=(ex,AY-.34,ez); A2.rotation_euler=(0,a2,0)
    for k in range(N):
        l=(t-k*P)%LOOP; I=IN[k]; O,AN=OT[k]
        h=HI[k]
        if l<.53: put(I,XP-.55,1.02-.2-h+.05)
        elif l<2.12: x,z=wrist(l); put(I,x,z-.2-h+.05,0,1,0,4*math.sin((l-.53)*5)*max(0,1-abs(l-1.3)))
        elif l<4.3: x=XB+(l-2.12)*V; z=BZ+.012; q=seg(l,2.12,2.2); put(I,x,z+(1.86-.15-h-z)*(1-q),0,1,0,0,x<.2)
        else: put(I,0,0,show=False)
        # out of the machine: slide, rise and face the viewer, then into the outbox
        t0=4.1; x=0+(l-t0)*V
        if l<t0 or l>10.2: put(O,0,0,show=False)
        else:
            r=seg(l,5.6,6.3)*(1-seg(l,8.2,8.9)); xx=min(x,XR+(l-t0-(XR/V))*.12) if x>XR else x
            if l>8.2: xx=XR+(8.2-t0-XR/V)*.12+(XE+.75-XR-(8.2-t0-XR/V)*.12)*seg(l,8.2,9.5)
            zz=BZ+.012+r*.72+(.45*math.sin(math.pi*seg(l,8.2,9.5)) if l>8.2 else 0); zz=zz-(1.6*seg(l,9.35,10.1) if l>9.35 else 0)
            put(O,xx,zz,-.55*r,.8+.5*r,0,0)
        n=AN[-1]; q=seg(l,6.2,6.5); ov=1+.35*math.sin(math.pi*min(1,max(0,(l-6.2)/.5)));  n.scale=(max(.001,q*ov),)*3
        if k==1:
            for i,b in enumerate(AN[:-1]): b.scale=(1,max(.03,seg(l,5.7+i*.09,6.35+i*.09)),1)
    # machine: gulp when an item goes in, eyes follow the work, blink
    u=(t-3.35)%P; g_=math.exp(-u*4)*math.sin(u*14)*.05; M.scale=(1+g_,1+g_,1-g_)
    look=math.cos(2*math.pi*(t-2.7)/P); E.location.x=-.2*look; E.location.z=1.2-.05*(1-abs(look))
    bl=max(.08,abs(math.sin(min(1,abs(((t+.3)%P)-1.5)/.1)*math.pi/2))); E.scale=(1,1,bl)
    RING.rotation_euler=(0,0,2*math.pi*t/P*2/3*1.0); ANT.scale=(1,1,1+.12*math.sin(2*math.pi*t/P*2))
    for i,o in enumerate(DOT): o.scale=(1+.5*max(0,math.sin(2*math.pi*(t/P*2-i/4))),)*3
# room
bpy.ops.mesh.primitive_plane_add(size=80,location=(0,0,0)); fl=bpy.context.object; fl.data.materials.append(NAVY)
bpy.ops.mesh.primitive_plane_add(size=80,location=(0,5.5,0),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(NAVY)
W0=bpy.data.worlds.new('w'); S.world=W0; W0.use_nodes=True; W0.node_tree.nodes['Background'].inputs[0].default_value=lin('#6d8496'); W0.node_tree.nodes['Background'].inputs[1].default_value=.95
area((-5,-6,8),(0,0,1),4,1500,'#fff4ea'); area((6,-5,5),(1,0,1),5,620,'#c4d6e4')
camera((.5,-17.5,5.4),(.5,0,2.3),49)
S.render.engine='CYCLES'; S.cycles.device='CPU'; S.cycles.samples=SPP; S.cycles.use_denoising=True; S.cycles.adaptive_threshold=.05; S.cycles.max_bounces=3; S.cycles.diffuse_bounces=2; S.render.use_persistent_data=True; S.cycles.caustics_reflective=False
S.render.resolution_x=W; S.render.resolution_y=H; S.render.resolution_percentage=100
try: S.view_settings.view_transform='Khronos PBR Neutral'
except Exception as e: print(e)
S.render.image_settings.file_format='PNG'; S.render.image_settings.compression=15
import os,time
if len(sys.argv)>8: S.render.use_border=True; S.render.use_crop_to_border=False; S.render.border_min_x,S.render.border_max_x=0,1; S.render.border_min_y,S.render.border_max_y=map(float,sys.argv[8].split(','))
for f in range(F0,F1,FS):
    p=f'{OUT}/{f:04d}.png'
    if os.path.exists(p): continue
    a=time.time(); frame(f); S.render.filepath=p; bpy.ops.render.render(write_still=True); print('T',f,round(time.time()-a,1),flush=True)
