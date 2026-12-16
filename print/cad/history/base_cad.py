import cadquery as cq, math
R=100; FY=-78; H=52; W=2.4; T=3
def outline(r,fy):
    a=math.asin(fy/r); x=math.cos(a)*r
    return (cq.Workplane("XY").moveTo(-x,fy).lineTo(x,fy)
            .threePointArc((r*math.cos(math.pi/2*0),r*math.sin(0)+0) if False else (r,0),(0,r)) )
def prof(r,fy):
    a=math.asin(fy/r); x=math.cos(a)*r
    return cq.Workplane("XY").moveTo(-x,fy).lineTo(x,fy).threePointArc((r,0),(0,r)).threePointArc((-r,0),(-x,fy)).close()
# ---- base shell
outer=prof(R,FY).extrude(H).edges(">Z").fillet(4)
inner=prof(R-W,FY+W).extrude(H-T)
base=outer.cut(inner)
# pedestal socket
SOCK=70
base=base.cut(cq.Workplane("XY").circle(SOCK/2).extrude(H+1))
# arc holes: 12 at r=64
HOLE=7; RH=64
pts=[(RH*math.cos(math.radians(15+30*k)),RH*math.sin(math.radians(15+30*k))) for k in range(12)]
base=base.cut(cq.Workplane("XY").pushPoints(pts).circle(HOLE/2).extrude(H+1))
# LCD window (bezel 71.2 x 24.2 + clearance), centered x=-12, z=31
LX=-12; LZ=31
win=cq.Workplane("XZ").center(LX,LZ).rect(72.5,25.5).extrude(-20).translate((0,FY-5,0))
win=cq.Workplane("XY").box(72.5,20,25.5).translate((LX,FY+5,LZ))
base=base.cut(win)
# LCD rails: PCB 80 x 36 x 1.6 sits flat on the inner front wall; rails hold its left and right edges
yi=FY+W
for sx in (-1,1):
    ex=LX+sx*40.3          # PCB edge + 0.3 clearance
    side=cq.Workplane("XY").box(2.4,4.2,H-T-6).translate((ex+sx*1.2,yi+2.1,6+(H-T-6)/2))
    lip=cq.Workplane("XY").box(4.4,1.8,H-T-6).translate((ex-sx*0.8,yi+2.2+0.9+0.6,6+(H-T-6)/2))
    base=base.union(side).union(lip)
# touch pad: 18 mm recess 1.2 deep + 9 mm through hole, at x=44
TX=44
base=base.cut(cq.Workplane("XY").box(30,1.2*2,30).translate((0,0,0)).intersect(cq.Workplane("XY").box(30,2.4,30)) .translate((0,0,0))) if False else base
rec=cq.Workplane("XZ",origin=(0,FY,0)).center(TX,LZ).circle(9).extrude(-1.2)
thr=cq.Workplane("XZ",origin=(0,FY,0)).center(TX,LZ).circle(4.5).extrude(-5)
base=base.cut(rec).cut(thr)
# engraved label under the screen
txt=(cq.Workplane("XZ",origin=(0,FY,0)).center(0,10).text("CYGNUS LAB",7,-0.8,kind="bold",halign="center",valign="center"))
base=base.cut(txt)
# USB slot in back wall, open at bottom. Uno USB jack center maps to x=11.4
UX=11.4
base=base.cut(cq.Workplane("XY").box(18,20,24).translate((UX,R-5,12)))
# ---- pedestal (separate part): sits on top, spigot into socket, open window for light
PD=96; PH=14
ped=(cq.Workplane("XY").circle(PD/2).workplane(offset=PH).circle(PD/2-3).loft()
     .edges(">Z").fillet(2))
ped=ped.union(cq.Workplane("XY").circle(SOCK/2-0.25).extrude(-5))
ped=ped.cut(cq.Workplane("XY").workplane(offset=-6).circle(28).extrude(PH+8))
# shallow seat ring on top for the cluster
ped=ped.cut(cq.Workplane("XY").workplane(offset=PH-1).circle(42).circle(28).extrude(2))
# ---- bottom cover: plate + friction lip + Uno pegs
plate=prof(R,FY).extrude(2.4).edges("<Z").chamfer(0.8).translate((0,0,-2.4))
lip=prof(R-W-0.3,FY+W+0.3).extrude(4).cut(prof(R-W-2.1,FY+W+2.1).extrude(4))
lip=lip.cut(cq.Workplane("XY").box(20,20,10).translate((UX,R-6,0)))     # gap for USB slot
# keep lip clear of LCD rails
lip=lip.cut(cq.Workplane("XY").box(92,12,10).translate((LX,FY+W+4,0)))
cover=plate.union(lip)
YB=89  # Uno edge (USB side) position
uno=[(13.97,2.54),(15.24,50.8),(66.04,7.62),(66.04,35.56)]
peg=[(uy-26.67,YB-ux) for ux,uy in uno]
cover=cover.union(cq.Workplane("XY").pushPoints(peg).circle(3).extrude(5))
cover=cover.union(cq.Workplane("XY").workplane(offset=5).pushPoints(peg).circle(1.45).extrude(3).faces(">Z").edges().chamfer(0.5))
# finger notch
cover=cover.cut(cq.Workplane("XY").box(24,10,6).translate((0,FY+2,-2.4)))
out="/home/user/event-horizon-lab/print/"
for n,s in [("base",base),("pedestal",ped),("bottom-cover",cover)]:
    cq.exporters.export(s,out+f"cygnus-{n}.step"); cq.exporters.export(s,out+f"cygnus-{n}.stl",tolerance=0.05,angularTolerance=0.1)
    bb=s.val().BoundingBox(); print(n,round(bb.xlen,1),round(bb.ylen,1),round(bb.zlen,1),"vol cm3",round(s.val().Volume()/1000,1),"valid",s.val().isValid())
