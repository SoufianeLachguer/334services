import bpy, bmesh, math, sys, json
from mathutils import Vector
shot=sys.argv[1]; W=int(sys.argv[2]); H=int(sys.argv[3]); SPP=int(sys.argv[4]); OUT=sys.argv[5]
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
NAVY=mat('navy','#24425a',0,.75,0,.25); CREAM=mat('cream','#e9e4e0',0,.6,0,.15); CORAL=mat('coral','#fc563c',0,.45,0,.08)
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
def macbook(img,loc,rz,openA=108):
    R=empty(loc,(0,0,rz)); w,d=3.12,2.2
    slab('base',w,d,.105,.12,ALU,.018,R,(0,0,.01))
    slab('well',2.76,1.12,.002,.05,WELL,0,R,(0,.33,.1145))
    rows=[(14,.085),(14,.165),(14,.165),(13,.165),(12,.165)]; y=.33+.56-.03
    for n,h in rows:
        y-=h; tw=2.70; g=.03; k=(tw-g*(n-1))/n
        for i in range(n): slab('k',k,h-.028,.016,.022,KEY,.004,R,(-tw/2+k/2+i*(k+g),y+h/2,.112))
    y-=.165; xs=[(.19,4),(.95,1),(.19,5)]; x=-1.35
    for ww,n in xs:
        for i in range(n): slab('k',ww-.0,.137,.016,.022,KEY,.004,R,(x+ww/2,y+.0825,.112)); x+=ww+.0156
    slab('tp',1.3,.78,.003,.05,mat('tp','#b9bcbf',1,.38),.002,R,(0,-.68,.1135))
    L=empty((0,d/2-.02,.115),(0,0,0),R); L.rotation_euler=(math.radians(openA),0,0)   # lid local: XY plane, +Y away from hinge
    L.rotation_euler=(math.radians(180-openA),0,0)
    # local axes: lid lies toward -Y when closed; use rotated frame
    L.rotation_euler=(math.radians(openA-180+0),0,0)
    F=empty((0,0,0),(0,0,0),L)
    slab('lid',w,2.12,.045,.12,ALU,.012,F,(0,-1.06,0))
    slab('glass',w-.05,2.07,.002,.1,BLK,0,F,(0,-1.06,-.003))
    s=slab('scr',w-.13,1.93,0,.06,screen(img),0,F,(0,-1.045,-.0045),True); s.rotation_euler=(math.pi,0,0)
    n=slab('notch',.34,.075,.001,.03,BLK,0,F,(0,-2.0,-.0062))
    return R
def iphone(img,loc,rot):
    R=empty(loc,rot); w,h=.72,1.5   # local: XY plane screen facing +Z
    slab('ph',w,h,.08,.125,TI,.018,R,(0,0,0)); slab('pg',w-.022,h-.022,.003,.115,BLK,0,R,(0,0,.0795))
    slab('ps',w-.06,h-.06,0,.098,screen(img,1.3),0,R,(0,0,.0835),True)
    slab('isl',.2,.056,.001,.028,BLK,0,R,(0,.655,.084))
    for x,y,l in ((.36,.32,.2),(-.365,.36,.11),(-.365,.2,.11)): 
        b=slab('bt',.012,l,.03,.005,TI,.003,R,(x,y,.025))
    return R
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
# room
area((0,-2,6.5),(0.5,3.6,1.8),6,220,'#a9bccb')
bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,0)); fl=bpy.context.object
bpy.ops.mesh.primitive_plane_add(size=60,location=(0,3.6,0),rotation=(math.pi/2,0,0)); wall=bpy.context.object; wall.data.materials.append(NAVY)
fl.data.materials.append(NAVY)
W0=bpy.data.worlds.new('w'); S.world=W0; W0.use_nodes=True; W0.node_tree.nodes['Background'].inputs[0].default_value=lin('#54697a'); W0.node_tree.nodes['Background'].inputs[1].default_value=.75
area((0,-3,7),(0,3.6,2.5),6,260,'#9fb6c8')
# sun through a window: slanted light with bars
sun=bpy.data.lights.new('sun','SUN'); sun.energy=3.6; sun.angle=math.radians(1.6); sun.color=lin('#fff0e2')[:3]; so=bpy.data.objects.new('sun',sun); C.objects.link(so)
sd=Vector((.62,.62,-.62)); so.rotation_euler=sd.to_track_quat('-Z','Y').to_euler()
CARD=[]
def window(center,w=5,h=5,nx=3,nz=2,bar=.22):
    # frame perpendicular to the sun: big card with holes made from strips
    q=sd.to_track_quat('-Z','Y'); E=empty(); E.rotation_mode='QUATERNION'; E.rotation_quaternion=q; E.location=Vector(center)-sd.normalized()*9
    def strip(cx,cy,sx,sy): CARD.append(slab('s',sx,sy,.05,.001,NAVY,0,E,(cx,cy,0))); CARD[-1].visible_camera=False; CARD[-1].visible_glossy=False
    for i in range(1,nx): strip(-w/2+w*i/nx,0,bar,h)
    for i in range(1,nz): strip(0,-h/2+h*i/nz,w,bar)
    B=14; strip(-w/2-B/2,0,B,3*B); strip(w/2+B/2,0,B,3*B); strip(0,h/2+B/2,w,B); strip(0,-h/2-B/2,w,B)
T='/tmp/bl/'
if shot=='a':
    arch(2.3,3.5,.5,(2.7,2.6,0),CORAL); slab('step',7.4,3.2,.42,.35,CREAM,.05,None,(1.0,.3,0)); cyl(.62,.95,(3.55,.7,.42),CREAM); ball(.42,(3.55,.7,1.37),CORAL)
    macbook(T+'d3.png',(.45,.35,.42),-14); iphone(T+'m3.png',(2.35,-.35,1.16),(78,0,-20)); slab('st',.5,.3,.42,.06,CORAL,.02,None,(2.4,-.18,.42))
    window((.8,.6,.8),6.5,6); camera((-.35,-7.6,2.35),(.75,.3,1.3),42)
    area((-4,-4,4),(0,0,1),4,90,'#dfe9f2')
if shot=='b':
    cyl(2.5,.4,(.8,.6,0),CREAM,160,.04); cyl(1.35,.35,(.8,1.2,.4),CORAL,160,.04); arch(1.7,3.2,.5,(-2.3,2.5,0),CREAM)
    iphone(T+'m0.png',(.1,-.35,1.145),(80,0,12)); slab('st',.5,.3,.4,.06,CORAL,.02,None,(.06,-.17,.4)); iphone(T+'m2.png',(1.05,.75,1.5),(82,0,-14)); iphone(T+'m4.png',(1.95,-.2,1.145),(80,0,-24)); slab('st',.5,.3,.4,.06,CORAL,.02,None,(2.02,-.02,.4))
    slab('st',.5,.3,.05,.06,CREAM,.02,None,(1.1,.92,.75)); ball(.3,(-1.0,-.1,.4),CORAL)
    window((.8,.4,1),6,6,2,3); camera((.55,-6.6,1.75),(.6,.3,1.32),44); area((-4,-4,4),(0,0,1),4,90,'#dfe9f2')
if shot=='c':
    for i in range(4): slab('st',9,1.1,.32*(i+1),.02,CREAM if i!=2 else CORAL,.03,None,(1,.1+i*.95,0))
    slab('top',4.6,2.7,.36,.3,CREAM,.05,None,(1.1,-.9,0)); macbook(T+'d6.png',(1.05,-.95,.36),18,112); iphone(T+'m6.png',(-.75,-1.45,.37),(0,0,14)); ball(.36,(3.0,.25,.32),CORAL)
    window((1,.2,.6),6,6,4,1,.3); camera((-1.6,-7.2,4.2),(.75,-.2,1.05),46); area((4,-5,4),(0,0,1),4,110,'#dfe9f2')
if shot=='d':
    slab('t',12,2.6,.3,.3,CREAM,.05,None,(1,.4,0)); arch(3.4,3.9,.4,(.7,2.9,0),CREAM); arch(2.5,3.3,.3,(.7,2.65,0),CORAL)
    macbook(T+'d2.png',(-.75,.2,.3),12); macbook(T+'d1.png',(2.75,.35,.3),-14); iphone(T+'m1.png',(1.0,-.5,1.045),(79,0,-3)); slab('st',.5,.3,.36,.06,CORAL,.02,None,(1.0,-.32,.3))
    window((.8,.5,1),7,6,3,3,.2); camera((.6,-7.9,2.2),(.35,.3,1.65),41); area((-4,-4,4),(0,0,1),4,90,'#dfe9f2')
V=sys.argv[6] if len(sys.argv)>6 else 'w'
CAMS={('a','w'):((-1.2,-12.6,3.1),(.55,.3,1.78),39),('b','w'):((.2,-12.0,2.6),(.35,.3,1.65),41),('c','w'):((-2.6,-12.0,5.6),(.3,-.2,1.4),40),('d','w'):((.5,-14.0,3.0),(.45,.3,1.95),41),
('a','m'):((.2,-13.5,3.0),(1.35,.3,2.35),46),('b','m'):((.5,-11.5,2.2),(.95,.3,2.1),46),('c','m'):((-1.6,-12.6,5.6),(.75,-.4,1.75),46),('d','m'):((.7,-14.5,2.9),(1.0,.3,2.45),46),
('b','s'):((-.7,-3.5,1.7),(.35,0,1.15),46),('c','s'):((-1.1,-4.9,2.6),(.95,-.9,.75),46),('d','s'):((.9,-5.4,1.7),(1.0,0,1.0),46),('a','s'):((-.2,-5.4,2.1),(1.0,.4,1.15),46)}
bpy.data.objects.remove(S.camera); camera(*CAMS[(shot,V)])
S.render.engine='CYCLES'; S.cycles.device='CPU'; S.cycles.samples=SPP; S.cycles.use_denoising=True; S.cycles.adaptive_threshold=.02; S.cycles.max_bounces=6
S.render.resolution_x=W; S.render.resolution_y=H; S.render.resolution_percentage=100
try: S.view_settings.view_transform='Khronos PBR Neutral'
except Exception as e: print(e)
S.render.image_settings.file_format='PNG'; S.render.filepath=OUT; bpy.ops.render.render(write_still=True)
for o_ in CARD: o_.hide_viewport=True
bpy.context.view_layer.update()
# depth map by ray casting (nearer = brighter)
import numpy as np
dg=bpy.context.evaluated_depsgraph_get(); cam=S.camera; dw,dh=(320,round(320*H/W)); fr=[cam.matrix_world@v for v in cam.data.view_frame(scene=S)]; o=cam.matrix_world.translation
tr,br,bl,tl=fr; A=np.zeros((dh,dw)); fwd=(cam.matrix_world.to_quaternion()@Vector((0,0,-1)))
for j in range(dh):
    for i in range(dw):
        p=tl+(tr-tl)*((i+.5)/dw)+(bl-tl)*((j+.5)/dh); hit,loc,*_=S.ray_cast(dg,o,(p-o).normalized()); A[j,i]=(loc-o).dot(fwd) if hit else 60
A=1/A; A=(A-np.percentile(A,1))/(np.percentile(A,99)-np.percentile(A,1)); A=np.clip(A,0,1)
from PIL import Image
Image.fromarray((A*255).astype('uint8')).save(OUT.replace('.png','-z.png'))
