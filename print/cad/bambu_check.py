import sys, numpy as np, trimesh
from trimesh.grouping import group_rows
from shapely.ops import unary_union
m=trimesh.load(sys.argv[1], process=False)
raw=len(m.faces)
mp=trimesh.load(sys.argv[1])  # merged vertices
e=mp.edges_sorted
open_e=len(group_rows(e,require_count=1)); 
u,c=np.unique(e,axis=0,return_counts=True); nonman=int((c>2).sum())
print("triangles",raw)
print("size",(mp.bounds[1]-mp.bounds[0]).round(2))
print("open edges",open_e,"| non-manifold edges",nonman)
print("winding consistent",mp.is_winding_consistent,"| normals point outward (volume>0)",mp.volume>0)
print("degenerate faces",int((mp.area_faces<1e-10).sum()),"| duplicate faces",raw-len(np.unique(np.sort(mp.faces,axis=1),axis=0)))
print("separate pieces",len(mp.split(only_watertight=False)),"| watertight",mp.is_watertight,"| volume mm3",round(mp.volume))
# self-intersections via manifold3d
import manifold3d as mf
try:
    M=mf.Manifold(mf.Mesh(vert_properties=np.asarray(mp.vertices,dtype=np.float32),tri_verts=np.asarray(mp.faces,dtype=np.uint32)))
    print("manifold3d status",M.status(),"volume",round(M.volume()))
except Exception as ex: print("manifold3d error",ex)
# layer-by-layer slice like a slicer: empty layers and floating islands
prev=None; empty=[]; floating=[]
zs=np.arange(0.1,mp.bounds[1][2],0.2)
for z in zs:
    s=mp.section(plane_origin=[0,0,z],plane_normal=[0,0,1])
    if s is None: empty.append(round(z,1)); prev=None; continue
    p=s.to_planar(to_2D=np.eye(4))[0]
    polys=p.polygons_full; cur=unary_union(polys)
    if prev is not None:
        for g in polys:
            if g.area>0.5 and g.intersection(prev).area < 0.05*g.area: floating.append((round(z,1),round(g.area,1),[round(v,1) for v in g.bounds]))
    prev=cur
print("empty layers",empty)
print("floating islands (no support from layer below)",floating[:10], "count",len(floating))
