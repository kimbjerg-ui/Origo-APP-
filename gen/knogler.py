"""Knogler i høj opløsning til 3d/krop3.glb og 3d/fod2.glb.

Kilde: BodyParts3D (The Database Center for Life Science, CC BY-SA 2.1 JP), hentet fra
https://github.com/Kevin-Mattheus-Moerman/BodyParts3D
Hver knogle lægges oven på Origos gamle knogle (3d/skelet.json) med skala, drejning og stift, så led og muskler stadig passer.
Kraniet lægges på plads samlet, så sømmene mellem knoglerne passer.

Kør:
  git clone --depth 1 https://github.com/Kevin-Mattheus-Moerman/BodyParts3D bp
  node gen/knogler-ud.mjs gammel.json                      # de gamle knogler som punkter (kræver samme pakker som gen/krop.mjs)
  python3 gen/knogler.py bp gammel.json knogler.json       # kræver numpy og scipy
  KNOGLER=knogler.json node gen/krop.mjs && KNOGLER=knogler.json node gen/krop.mjs fod
"""
import json, re, struct, sys
import numpy as np
from scipy.spatial import cKDTree as T
BP, GAMMEL, UD = sys.argv[1:4]
import os
# 1) Hvilken fil hører til hvilken knogle?
L=[l.rstrip('\n').split('\t') for l in open(BP + '/assets/BodyParts3D_data/parts_list_e.txt',encoding='utf-8',errors='replace')]
E={l[-1]:l[0] for l in L};h={f[:-4] for f in os.listdir(BP + '/assets/BodyParts3D_data/stl')}
N=list(json.load(open(GAMMEL)))
O={'1st':'first','2d':'second','2nd':'second','3d':'third','3rd':'third','4th':'fourth','5th':'fifth','6th':'sixth','7th':'seventh','8th':'eighth','9th':'ninth','10th':'tenth','11th':'eleventh','12th':'twelfth'}
OL=list(dict.fromkeys(O.values()));FN={'first':'thumb','second':'index finger','third':'middle finger','fourth':'ring finger','fifth':'little finger'};TN={'first':'big toe','second':'second toe','third':'third toe','fourth':'fourth toe','fifth':'little toe'}
M={};mangler=[]
for n in N:
    b=re.sub(r'\.r\.?\s*$','',n).strip();r='right ';c=[]
    if m:=re.match(r'(Proximal|Middle|Distal) phalanx of (\w+) finger( of foot)?$',b):
        o=O.get(m[2],m[2]);c=[f'{m[1].lower()} phalanx of right {(TN if m[3] else FN)[o]}']
    elif m:=re.match(r'Rib \((\w+)\)',b): c=[f'right {O[m[1]]} rib']
    elif m:=re.match(r'Costal cart of (\w+) rib',b): c=[f'right {O[m[1]]} costal cartilage']
    elif m:=re.match(r'(Cervical|Thoracic|Lumbar) vertebrae \(\w(\d+)\)',b): c=[f'{OL[int(m[2])-1]} {m[1].lower()} vertebra']
    elif m:=re.match(r'(\w+) metacarpal bone',b): c=[f'right {O[m[1]]} metacarpal bone']
    elif re.match(r'(Upper|Lower)',b):
        u,t=b.split(' ',1);t=t.replace(' tooth','').lower();u=u.lower();p=re.match(r'(first |second |medial |lateral )?(\w+)',t);a=(p[1] or '').strip().replace('medial','central');c=[f"right {u} {a+' ' if a else ''}secondary {p[2]} tooth"]
    else:
        l=b.lower();c=[r+l,l,r+l.replace(' bone',''),l.replace(' bone',''),r+l+' bone',{'triquetrum':'right triquetral','lunate bone':'right lunate','navicular bone':'navicular bone of right foot','atlas (c1)':'atlas','axis (c2)':'axis','manubrium of sternum':'manubrium','parietal bone right':'right parietal bone','parietal bone left':'left parietal bone','maxilla bone':'right maxilla','inferior nasal concha bone':'right inferior nasal concha','sesamoid bones of foot':'sesamoid bone of right foot'}.get(l,'')]
    f=next((E[x] for x in c if x in E and E[x] in h),None)
    if f:M[n]=f
    else:mangler.append(n)
print(len(M), 'knogler fundet. Mangler:', mangler)
# 2) Hver knogle for sig
def stl(f):
    b=open(BP+'/assets/BodyParts3D_data/stl/'+f+'.stl','rb').read()
    n=struct.unpack('<I',b[80:84])[0]
    if len(b)==84+50*n: return np.frombuffer(b[84:],dtype=np.dtype([('n','<3f4'),('v','<9f4'),('a','<u2')]))['v'].reshape(-1,3)
    import re;return np.array(re.findall(rb'vertex\s+(\S+)\s+(\S+)\s+(\S+)',b),dtype=float)
G=json.load(open(GAMMEL));ud={}
def prv(P,I,n,rng):
    a,b,c=P[I[:,0]],P[I[:,1]],P[I[:,2]];ar=np.linalg.norm(np.cross(b-a,c-a),axis=1);k=rng.choice(len(I),n,p=ar/ar.sum());u=rng.random((n,2));m=u.sum(1)>1;u[m]=1-u[m];return a[k]+u[:,:1]*(b[k]-a[k])+u[:,1:]*(c[k]-a[k])
rng=np.random.default_rng(1);
for k,f in M.items():
    v=stl(f).astype(float);v=np.c_[v[:,0],v[:,2],-v[:,1]]/1000
    q=np.round(v*1e6).astype(int);u,inv=np.unique(q,axis=0,return_inverse=True);P=u/1e6;I=inv.reshape(-1,3);I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])]
    g=G[k];GP=np.array(g['P']);GI=np.array(g['I']).reshape(-1,3);X=prv(P,I,5000,rng);Y=prv(GP,GI,15000,rng);ty=T(Y)
    A=np.eye(3);t=Y.mean(0)-X.mean(0)
    for it in range(60):
        Z=X@A.T+t;d,i=ty.query(Z);ok=d<np.quantile(d,.92);B=np.c_[X[ok],np.ones(ok.sum())];W,*_=np.linalg.lstsq(B,Y[i[ok]],rcond=None)
        if it<20: # først kun stift + skala
            c1,c2=X[ok].mean(0),Y[i[ok]].mean(0);U,SS,Vt=np.linalg.svd((X[ok]-c1).T@(Y[i[ok]]-c2));R=(Vt.T@U.T);R=R if np.linalg.det(R)>0 else R*0+np.eye(3);s=SS.sum()/((X[ok]-c1)**2).sum();A=R*s;t=c2-A@c1
        else: A=W[:3].T;t=W[3]
    ud[k]=(P@A.T+t,I)
# 3) Kranie og underkæbe samlet
def raa(f):
    v=stl(f).astype(float);v=np.c_[v[:,0],v[:,2],-v[:,1]]/1000;u,inv=np.unique(np.round(v*1e6).astype(int),axis=0,return_inverse=True);I=inv.reshape(-1,3);I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])];return u/1e6,I
SK=[k for k in M if re.search('Frontal|Parietal|Occipital|Temporal|Sphenoid|Ethmoid|Vomer|Zygom|Lacrimal|Nasal|nasal|Maxilla|Palatine|Upper',k)]
UK=[k for k in M if re.search('Mandible|Lower',k)]
for navn,g in(('kranie',SK),('underkæbe',UK)):
    R={k:raa(M[k]) for k in g};X=np.vstack([prv(*R[k],1500,rng) for k in g]);Y=np.vstack([prv(np.array(G[k]['P']),np.array(G[k]['I']).reshape(-1,3),4000,rng) for k in g])
    # start i den gamle: brug samme punkter som enkeltvis tilpasning
    a=np.vstack([R[k][0][::7] for k in g]);b=np.vstack([ud[k][0][::7] for k in g]);W=np.linalg.lstsq(np.c_[a,np.ones(len(a))],b,rcond=None)[0];ty=T(Y)
    for it in range(40):
        Z=np.c_[X,np.ones(len(X))]@W;d,i=ty.query(Z);ok=d<np.quantile(d,.9);W=np.linalg.lstsq(np.c_[X[ok],np.ones(ok.sum())],Y[i[ok]],rcond=None)[0]
    print(navn,len(g),'snit mm',d.mean()*1000,'95%',np.quantile(d,.95)*1000,np.linalg.svd(W[:3])[1].round(3))
    for k in g: P,I=R[k];ud[k]=(np.c_[P,np.ones(len(P))]@W,I)
json.dump({k:{'P':np.round(P,6).ravel().tolist(),'I':I.ravel().tolist()} for k,(P,I) in ud.items()},open(UD,'w'))
