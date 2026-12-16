import cadquery as cq, math, os
H=56; RB=120; RT=94; WALL=3.0
r=lambda z: RT+(RB-RT)*(1-z/H)**2.2
zs=[H*i/20 for i in range(21)]
def body(off,ztop):
    pts=[(r(z)-off,z) for z in zs if z<=ztop]
    if pts[-1][1]<ztop: pts.append((r(ztop)-off,ztop))
    w=cq.Workplane("XZ").moveTo(0,0).lineTo(pts[0][0],0).spline(pts[1:],includeCurrent=True).lineTo(0,ztop).close()
    return w.revolve(360,(0,0,0),(0,1,0))
# ===== VOLCANO BODY: open top and bottom
shell=body(0,H).cut(body(WALL,H).translate((0,0,0))).cut(cq.Workplane("XY").circle(RT-WALL+0.01).extrude(H+5).translate((0,0,H-1)))
# make sure the top is open: cut everything inside the inner wall
shell=body(0,H).cut(body(WALL,H+0.0))
shell=shell.cut(cq.Workplane("XY").workplane(offset=H-0.5).circle(RT-WALL+0.2).extrude(5))
# inner ledge for the deck, 45-degree underside so it prints without supports
DK_T=3
ledge=(cq.Workplane("XZ").polyline([(86,H-DK_T),(92.5,H-DK_T),(92.5,H-DK_T-7.5),(86,H-DK_T-1)]).close()
       .revolve(360,(0,0,0),(0,1,0)))
shell=shell.union(ledge)
# ===== v4: screen sunk into the sloped wall as a flat inset panel (no pod)
W2=2.4; FW=92; PH=48; DEP=18; ZC=25; TILT=-24
import math as _m
rr=lambda z: RT+(RB-RT)*(1-z/H)**2.2
s,c=_m.sin(_m.radians(24)),_m.cos(_m.radians(24))
Y0=-(rr(ZC)-1.0)                      # plane 1 mm inside the outer surface at the centre line
place=lambda w: w.rotate((0,0,0),(1,0,0),TILT).translate((0,Y0-(PH/2)*s,ZC-(PH/2)*c))
B=lambda x0,x1,y0,y1,z0,z1: cq.Workplane("XY").box(x1-x0,y1-y0,z1-z0,centered=False).translate((x0,y0,z0))
# half-space z + y <= k (a 45-degree plane; going outward (-y) it rises, going inward (+y) it falls)
def hs(k): return cq.Workplane("YZ").polyline([(-400,k+400),(400,k-400),(400,-400),(-400,-400)]).close().extrude(400,both=True)
def wpt(ly,lz):   # world (y,z) of a local panel point
    a=_m.radians(24); return (Y0-(PH/2)*s + ly*_m.cos(a)+lz*_m.sin(a), ZC-(PH/2)*c - ly*_m.sin(a)+lz*_m.cos(a))
ye,ze=wpt(0,PH); yi,zi=wpt(W2,PH-W2)
# outside cut: its top edge leaves a 45-degree lip above the screen instead of a flat ceiling
outside=place(B(-FW/2,FW/2,-60,0,0,PH+40)).intersect(hs(ye+ze))
plug=place(B(-FW/2,FW/2,0,DEP,0,PH))
# inside: 45-degree roof falling inward from the top of the panel instead of a flat ceiling
hollow=place(B(-FW/2+W2,FW/2-W2,W2,DEP+1,W2,PH+40)).intersect(hs(yi+zi))
WZ=25
win=B(-36.25,36.25,-1,W2+1,WZ-12.75,WZ+12.75)
winch=cq.Workplane("YZ").polyline([(-1,WZ+12.75),(W2+1,WZ+12.75),(W2+1,WZ+12.75+W2+2)]).close().extrude(72.5).translate((-36.25,0,0))
txt=cq.Workplane("XZ").center(0,6.5).text("CYGNUS LAB",6,-0.8,kind="bold",halign="center",valign="center")
# 4 posts for the 1602's corner holes (75 x 31 apart), pilot holes for M2.5 screws; bezel sits in the window
posts=None
for px in (-37.5,37.5):
    for pz in (WZ-15.5,WZ+15.5):
        p=cq.Workplane("XZ").center(px,pz).circle(3).extrude(-4.6).translate((0,W2,0)).cut(cq.Workplane("XZ").center(px,pz).circle(1.05).extrude(-4.6).translate((0,W2,0)))
        posts=p if posts is None else posts.union(p)
shell=shell.cut(outside).union(plug).cut(hollow).union(place(posts))
# Dec 16: the two upper posts tilt down 24 degrees, so their tips started in midair (slicer "floating region").
# A 2.4 mm rib under each, with a 45-degree underside, lets them grow up from the panel. Kept outside the
# screen bezel (x 35.5) and short of the post tips, so the screen still sits flat on the posts.
for px in (-37.5,37.5):
    pz=WZ+15.5; yt,zt=wpt(W2+4.6,pz-3)
    above=cq.Workplane("YZ").polyline([(-400,-400+zt-yt),(400,400+zt-yt),(400,800),(-400,800)]).close().extrude(400,both=True)
    rib=place(B(px-1.2,px+1.2,W2-0.2,W2+4.6,pz-20,pz)).intersect(above)
    shell=shell.union(rib)
shell=shell.cut(place(win)).cut(place(txt))   # old winch chamfer replaced by wtop below

# fill the small air gap under the panel's bottom edge (it was a 66-degree overhang just above the plate)
under=place(B(-FW/2,FW/2,0,DEP,-30,0.01)).intersect(cq.Workplane("XY").box(400,400,60,centered=(True,True,False))).intersect(body(0,H))
shell=shell.union(under)
# window top edge: 45 degrees in the real (printed) orientation instead of a 66-degree ledge
def hs2(k): return cq.Workplane("YZ").polyline([(-400,-400+k),(400,400+k),(400,-800),(-400,-800)]).close().extrude(400,both=True)
wy,wz=wpt(0,WZ+12.75)
wtop=place(B(-36.25,36.25,-1,W2+1,WZ+12.75-0.01,WZ+12.75+10)).intersect(hs2(wz-wy))
shell=shell.cut(wtop)
# encoder on the curved wall, 45 degrees right of the screen: flat spot + 7.4 mm hole
KA=45; KZ=24
kr=rr(KZ)
spot=cq.Workplane("XZ").circle(8).extrude(-1.0)      # 16 mm flat spot, 1 mm deep at its centre
hole=cq.Workplane("XZ").circle(3.7).extrude(-12)
kp=lambda w: w.rotate((0,0,0),(1,0,0),TILT).translate((0,-kr,KZ)).rotate((0,0,0),(0,0,1),KA)
shell=shell.cut(kp(spot)).cut(kp(hole))
bed=cq.Workplane("XY").box(400,400,200,centered=(True,True,False))
shell=shell.intersect(bed)
pre=shell
UX=11.4
shell=shell.cut(cq.Workplane("XY").box(18,40,24,centered=(True,False,False)).translate((UX,92,0)))
# Snap-off tie across the bottom of the USB slot: closes the "C" into an "O" for the first 3 layers so the
# free wall ends can't curl up. 0.6 mm tall; break it out with pliers after printing. Plus a round pad under each end.
TIE=0.6
tie=pre.intersect(cq.Workplane("XY").box(18.2,40,TIE,centered=(True,False,False)).translate((UX,92,0)))
ears=cq.Workplane("XY").pushPoints([(UX-9-2,118.5),(UX+9+2,118.5)]).circle(7).extrude(TIE)
shell=shell.union(tie.union(ears),tol=0.01)   # plain union dropped the body here once

# ===== v3: mic grille (right side) and buzzer grille (left side), horizontal radial holes
ZG=26
def grille(side, pts):
    g=None
    for (a,b) in pts:
        c=cq.Workplane("YZ").center(b, ZG+a).circle(1.25).extrude(30).translate((side*85,0,0))
        if side<0: c=c.translate((-30,0,0))
        g=c if g is None else g.union(c)
    return g
hexp=[(0,0)]+[(5*math.sin(math.radians(60*k)),5*math.cos(math.radians(60*k))) for k in range(6)]
mic=grille(1,hexp)
slots=[(z,y) for z in (-5,0,5) for y in (-6,-2,2,6)]
buz=grille(-1,slots)
# Dec 16 fix: the outer wall was one 360-degree face; with the grille holes cut into it, the STL mesher
# skipped that face entirely (Bambu: 2238 open edges, empty layers). Split the round faces into 45-degree
# pieces first, then cut the grilles without re-merging them (clean=False). Result: one watertight solid.
from OCP.ShapeUpgrade import ShapeUpgrade_ShapeDivideAngle
_d=ShapeUpgrade_ShapeDivideAngle(math.pi/4, shell.val().wrapped); _d.Perform()
shell=cq.Workplane().add(cq.Shape.cast(_d.Result()))
shell=shell.cut(mic,clean=False).cut(buz,clean=False)
# ===== knob for the encoder's D shaft (6 mm, flat at 4.5)
kn=cq.Workplane("XY").circle(11).extrude(14).faces(">Z").edges().fillet(2)
for k in range(24):
    kn=kn.cut(cq.Workplane("XY").center(11*math.cos(k*math.pi/12),11*math.sin(k*math.pi/12)).circle(0.9).extrude(14))
bore=cq.Workplane("XY").circle(3.05).extrude(11).cut(cq.Workplane("XY").box(10,10,11,centered=(True,True,False)).translate((0,5+1.45,0)))
kn=kn.cut(bore)
kn=kn.cut(cq.Workplane("XY").workplane(offset=13.4).center(0,7).circle(1).extrude(1))

# ===== BOTTOM COVER: same as v2, lip notched under the screen panel
ring=body(0,H).cut(body(WALL,H)).intersect(cq.Workplane("XY").box(400,400,0.4,centered=(True,True,False)))
f=ring.faces("<Z").val(); outerW=f.outerWire(); innW=f.innerWires()[0]
plate=cq.Workplane("XY").add(cq.Face.makeFromWires(outerW)).wires().toPending().extrude(-2.4)
# lip follows the inside slope of the wall (0.25 mm gap), so it wedges in snugly
lip=body(WALL+0.25,H).cut(body(WALL+2.05,H)).intersect(cq.Workplane("XY").box(400,400,4,centered=(True,True,False)))
lip=lip.cut(cq.Workplane("XY").box(22,40,10,centered=(True,False,False)).translate((UX,90,0)))
lip=lip.cut(cq.Workplane("XY").box(FW+6,40,10,centered=(True,False,False)).translate((0,-130,0)))
cover=plate.union(lip)
YB=96; uno=[(13.97,2.54),(15.24,50.8),(66.04,7.62),(66.04,35.56)]
peg=[(uy-26.67,YB-ux) for ux,uy in uno]
cover=cover.union(cq.Workplane("XY").pushPoints(peg).circle(3).extrude(5)).union(cq.Workplane("XY").workplane(offset=5).pushPoints(peg).circle(1.45).extrude(3))
cover=cover.cut(cq.Workplane("XY").box(26,12,6).translate((60,-60,-2.4)))
import os; out=os.environ.get("OUT","/tmp/claude-0/s/014534361041/scratchpad/v3/v5_")
cq.exporters.export(shell,out+"body.stl",tolerance=0.05,angularTolerance=0.1)
cq.exporters.export(kn,out+"knob.stl",tolerance=0.05,angularTolerance=0.1)
bb=shell.val().BoundingBox(); print("body",round(bb.xlen,1),round(bb.ylen,1),round(bb.zlen,1),"valid",shell.val().isValid(),"solids",len(shell.solids().vals()))
print("knob valid",kn.val().isValid())
cq.exporters.export(cover,out+"cover.stl",tolerance=0.1,angularTolerance=0.2)
print("cover valid",cover.val().isValid())
cq.exporters.export(shell,out+"body.step");cq.exporters.export(cover,out+"cover.step");cq.exporters.export(kn,out+"knob.step")
# clash check: plug vs cover lip
X=shell.intersect(lip); print("lip clash mm3",round(X.val().Volume(),2)); bb=X.val().BoundingBox(); print("clash box",[round(v,1) for v in (bb.xmin,bb.xmax,bb.ymin,bb.ymax,bb.zmin,bb.zmax)])
