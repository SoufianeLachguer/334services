import numpy as np,math,json,shapefile,networkx as nx
from PIL import Image,ImageFilter
W,E,S,N=-12.2,9,27.8,51.4;R=6378137
X=lambda l:math.radians(l)*R
Y=lambda l:math.log(math.tan(math.pi/4+math.radians(l)/2))*R
a=np.load('/tmp/hh/rgb.npy');H=np.load('/tmp/hh/H.npy');h,w=a.shape[1:]
Hu=np.array(Image.fromarray(H).resize((w,h),Image.BICUBIC));q_=Hu[int(h*.6):,int(w*.78):];q_[(q_<=2)&(np.arange(q_.shape[0])[:,None]>h*.09)]=5
v=np.clip(a/3300,0,1)**.62
v=np.clip((v-.5)*1.12+.5,0,1);g=v.mean(0,keepdims=True);v=np.clip(g+(v-g)*1.28,0,1)
# hill shade from the real heights, light from the north-west
gy,gx=np.gradient(Hu,1000.);z=1/np.sqrt(1+(gx*6)**2+(gy*6)**2);sh=np.clip((-gx*6*.55*-1*-1-gy*6*.55*-1*-1+.63)*z/.63,.45,1.6)
hole=(a[0]==0)&(Hu>0)
for c,k in enumerate((.80,.66,.45)): v[c][hole]=k
v[0][hole]=.97;v[1][hole]=.87;v[2][hole]=.62;v=v*(0.45+.55*sh)
m=np.asarray(Image.fromarray((np.clip((Hu+1)/3,0,1)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1)))/255.
d=np.clip(-Hu/3200,0,1)**.55
sea=np.stack([.17-.12*d,.44-.27*d,.55-.27*d]);sea*=(.86+.14*np.clip(sh,.6,1.4))
o=(v*m+sea*(1-m)).clip(0,1)
y0=int((Y(N)-Y(50.6))/(Y(N)-Y(S))*h);y1=int((Y(N)-Y(29.0))/(Y(N)-Y(S))*h)
im=Image.fromarray((o.transpose(1,2,0)*255).astype('uint8')).crop((0,y0,w,y1));print(im.size)
D='/home/user/334services/demos/route/'
im.save(D+'map.webp',quality=74,method=6);im.resize((1152,round(im.size[1]/2)),Image.LANCZOS).save(D+'map-s.webp',quality=70,method=6)
hh=Image.fromarray(np.clip(Hu,0,3500)[y0:y1]).resize((256,round(256*im.size[1]/w)),Image.BOX);Image.fromarray((np.sqrt(np.asarray(hh).clip(0)/3500)*255).astype('uint8')).save(D+'h.png');print(hh.size)
im.resize((700,round(700*im.size[1]/w))).save('/tmp/sh.jpg')
# roads
C=dict(AGA=(-9.55,30.40),MAR=(-7.99,31.63),CAS=(-7.58,33.56),RAB=(-6.84,33.98),FES=(-5.00,34.03),TNG=(-5.51,35.87),NAD=(-2.95,35.25),ALG=(-5.45,36.14),MAL=(-4.42,36.73),GRX=(-3.60,37.19),ALM=(-2.46,36.85),MUR=(-1.13,37.99),VLC=(-0.40,39.47),TAR=(1.23,41.13),BCN=(2.15,41.39),PER=(2.89,42.69),SEV=(-5.97,37.38),MAD=(-3.70,40.41),ZAR=(-0.88,41.65),BUR=(-3.70,42.34),IRU=(-1.79,43.34),BOR=(-0.58,44.84),TLS=(1.44,43.60),MPL=(3.87,43.61),MRS=(5.38,43.31),LYO=(4.84,45.76),PAR=(2.35,48.82))
ED="AGA-MAR MAR-CAS CAS-RAB RAB-TNG RAB-FES FES-NAD ALG-MAL MAL-GRX GRX-ALM ALM-MUR GRX-MUR MUR-VLC VLC-TAR TAR-BCN BCN-PER ALG-SEV SEV-MAD GRX-MAD MAD-ZAR ZAR-TAR ZAR-BCN VLC-MAD VLC-ZAR MAD-BUR BUR-IRU ZAR-IRU IRU-BOR PER-MPL PER-TLS TLS-BOR BOR-PAR TLS-PAR MPL-LYO MPL-MRS MRS-LYO LYO-PAR TNG-NAD".split()
km=lambda p,q:2*6371*math.asin(math.sqrt(math.sin(math.radians(q[1]-p[1])/2)**2+math.cos(math.radians(p[1]))*math.cos(math.radians(q[1]))*math.sin(math.radians(q[0]-p[0])/2)**2))
import glob
sf=shapefile.Reader(glob.glob('/tmp/hh/rd/*.shp')[0]);F=[f[0] for f in sf.fields[1:]];ti=F.index('type')
G=nx.Graph();k=lambda p:(round(p[0]*50)/50,round(p[1]*50)/50)
for sr in sf.iterShapeRecords(bbox=[-11,29,9,50]):
    t=sr.record[ti]
    if 'erry' in t: continue
    f={'Major Highway':1,'Beltway':1.05,'Secondary Highway':1.35}.get(t,1.7);p=sr.shape.points;ps=list(sr.shape.parts)+[len(p)]
    for i in range(len(ps)-1):
        q=p[ps[i]:ps[i+1]]
        for u,v2 in zip(q,q[1:]):
            n_=max(1,int(km(u,v2)/1.5));L_=[(u[0]+(v2[0]-u[0])*t/n_,u[1]+(v2[1]-u[1])*t/n_) for t in range(n_+1)]
            for u1,v1 in zip(L_,L_[1:]):
                if k(u1)!=k(v1):
                    W_=km(k(u1),k(v1))*f
                    if not G.has_edge(k(u1),k(v1)) or G[k(u1)][k(v1)]['w']>W_: G.add_edge(k(u1),k(v1),w=W_)
# join loose ends closer than 3 km
from collections import defaultdict
cell=defaultdict(list)
for n in G: cell[(int(n[0]*20),int(n[1]*20))].append(n)
for n in [n for n in G if G.degree(n)==1]:
    c=(int(n[0]*20),int(n[1]*20));L=[q for i in(-1,0,1) for j in(-1,0,1) for q in cell[(c[0]+i,c[1]+j)] if q!=n]
    for q in sorted(L,key=lambda q:km(n,q))[:2]:
        if km(n,q)<4: G.add_edge(n,q,w=km(n,q)*2)
big=max(nx.connected_components(G),key=len);print(len(G),len(big),[len(c) for c in sorted(nx.connected_components(G),key=len)[-5:]])
near={}
for c,p in C.items():
    comp=G
    near[c]=min((n for n in G if len(cell)),key=lambda n:km(n,p)+(0))
Hm=Y(50.6)-Y(29.0);Wm=X(E)-X(W)
def uv(p): return [round((X(p[0])-X(W))/Wm,4),round((Y(50.6)-Y(p[1]))/Wm,4)]
def simp(P,e=.0012):
    if len(P)<3: return P
    a,b=np.array(P[0]),np.array(P[-1]);n=b-a;L=np.hypot(*n) or 1e-9;d=[abs((p[0]-a[0])*n[1]-(p[1]-a[1])*n[0])/L for p in P];i=int(np.argmax(d))
    return simp(P[:i+1],e)[:-1]+simp(P[i:],e) if d[i]>e else [P[0],P[-1]]
O={'c':{c:uv(near[c]) for c in C},'e':{}}
for e in ED:
    a_,b_=e.split('-')
    try: P=nx.shortest_path(G,near[a_],near[b_],weight='w')
    except Exception as x: print('NO',e,x);continue
    K=sum(km(u,v2) for u,v2 in zip(P,P[1:]));O['e'][e]=[round(K*.92),simp([uv(p) for p in P])];print(e,round(K),len(O['e'][e][1]),end='; ')
for e,P,K in(('TNG-ALG',[C['TNG'],(-5.46,35.98),C['ALG']],35),('NAD-ALM',[C['NAD'],(-2.8,35.7),C['ALM']],190),('TNG-BCN',[C['TNG'],(-5.25,35.98),(-2.0,36.35),(.35,37.9),(1.0,38.9),(1.3,40.0),C['BCN']],960)): O['e'][e]=[K,[O['c'][e[:3]]]+[uv(p) for p in P[1:-1]]+[O['c'][e[4:]]],1]
json.dump(O,open('/tmp/v5/net.json','w'),separators=(',',':'));print(len(json.dumps(O)))
