import sys,struct,numpy as np
def load(p):
    d=open(p,'rb').read()
    if d[:5]==b'solid' and b'facet' in d[:300]:
        v=[list(map(float,l.split()[1:])) for l in d.decode().splitlines() if l.strip().startswith('vertex')]
        return np.array(v).reshape(-1,3,3)
    n=struct.unpack('<I',d[80:84])[0]; a=np.frombuffer(d[84:84+n*50],dtype=np.dtype([('n','<f4',3),('v','<f4',(3,3)),('a','<u2')]));return a['v'].astype(float)
for p in sys.argv[1:]:
    T=load(p); e1=T[:,1]-T[:,0]; e2=T[:,2]-T[:,0]; N=np.cross(e1,e2); A=np.linalg.norm(N,axis=1)/2; N=N/np.maximum(np.linalg.norm(N,axis=1),1e-9)[:,None]
    cz=T[:,:,2].mean(1); bad=(N[:,2]< -float(__import__("os").environ.get("TH","0.7072")))&(cz>0.7)
    print(p.split('/')[-1],'overhang >45deg area mm2:',round(A[bad].sum(),1))
    if bad.any():
        C=T[bad].mean(1); Ab=A[bad]
        # cluster coarse by 10mm grid
        k={} 
        for c,a in zip(C,Ab):
            key=tuple((c//10*10).astype(int)); k[key]=k.get(key,0)+a
        for key,a in sorted(k.items(),key=lambda x:-x[1])[:12]: print('  ',key,round(a,1))
