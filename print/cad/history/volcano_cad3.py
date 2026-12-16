import cadquery as cq, math
H=56; RB=120; RT=94; WALL=3.0; TOPT=3
r=lambda z: RT+(RB-RT)*(1-z/H)**2.2
zs=[H*i/20 for i in range(21)]
def body(off,ztop):
    pts=[(r(z)-off,z) for z in zs if z<=ztop]
    if pts[-1][1]<ztop: pts.append((r(ztop)-off,ztop))
    w=cq.Workplane("XZ").moveTo(0,0).lineTo(pts[0][0],0).spline(pts[1:],includeCurrent=True).lineTo(0,ztop).close()
    return w.revolve(360,(0,0,0),(0,1,0))
base=body(0,H).cut(body(WALL,H-TOPT))
# rim ring
RIN,ROUT,RIMH=79,95,9
rim=cq.Workplane("XY").workplane(offset=H).circle(ROUT).circle(RIN).extrude(RIMH).faces(">Z").edges().fillet(3)
base=base.union(rim)
# built-in pedestal: hollow ring, open light window crossed by 3 spokes
SOCK=70; WIN=28; PR=48; PH=14
ped=cq.Workplane("XY").workplane(offset=H).circle(PR).extrude(PH).faces(">Z").edges().fillet(2)
ped=ped.cut(cq.Workplane("XY").workplane(offset=H-TOPT).circle(PR-2.4).circle(WIN+2.4).extrude(PH+TOPT-3))   # hollow underneath, 3 mm top
base=base.union(ped)
base=base.cut(cq.Workplane("XY").workplane(offset=H-TOPT-1).circle(WIN).extrude(PH+TOPT+5))                    # window
base=base.cut(cq.Workplane("XY").workplane(offset=H+PH-3).circle(WIN+2.5).extrude(5))                           # 3 mm ledge for the clear spoke insert
# collar under the deck that holds the white core cup
CUPR=35.5
collar=cq.Workplane("XY").workplane(offset=H-TOPT-10).circle(CUPR+0.25+2).circle(CUPR+0.25).extrude(10)
base=base.union(collar)
# outer 12 holes on the rim (6 arcs), inner 12 holes on the deck (6 arcs, offset 15 deg)
HOLE=10
outer=[(88*math.cos(math.radians(15+30*k)),88*math.sin(math.radians(15+30*k))) for k in range(12)]
inner=[(64*math.cos(math.radians(30*k)),64*math.sin(math.radians(30*k))) for k in range(12)]
base=base.cut(cq.Workplane("XY").pushPoints(outer+inner).circle(HOLE/2).extrude(H+RIMH+5))
# ---- screen pod, built in local coords (front face at y=0, facing -y), then tilted back
PW,PD,PHt,W2=130,32,50,2.4
LX=-16; LZ=PHt-W2-18   # PCB pushed to the top: PCB local z = 11.6..47.6, centre 29.6
pod=cq.Workplane("XY").box(PW,PD,PHt,centered=(True,False,False)).edges("|Y and >Z").fillet(4)
void=cq.Workplane("XY").box(PW-2*W2,80,PHt-W2+30,centered=(True,False,False)).translate((0,W2,-30))
win=cq.Workplane("XY").box(72.5,10,25.5).translate((LX,0,29.6))
rec=cq.Workplane("XZ").center(18*0+44,29.6).circle(9).extrude(-1.2)          # touch recess on front face
thr=cq.Workplane("XZ").center(44,29.6).circle(4.5).extrude(-6)
txt=cq.Workplane("XZ").center(LX+0,8).text("CYGNUS LAB",6.5,-0.8,kind="bold",halign="center",valign="center")
rails=None
for sx in (-1,1):
    ex=LX+sx*40.3
    side=cq.Workplane("XY").box(2.4,4.2,PHt-W2-8,centered=(True,False,False)).translate((ex+sx*1.2,W2,8))
    lip=cq.Workplane("XY").box(4.4,1.8,PHt-W2-8,centered=(True,False,False)).translate((ex-sx*0.8,W2+2.2,8))
    rails=side.union(lip) if rails is None else rails.union(side).union(lip)
TILT=-24
place=lambda s: s.rotate((0,0,0),(1,0,0),TILT).translate((0,-118,0))
podS=place(pod); voidS=place(void); railsS=place(rails)
base=base.union(podS).cut(voidS).union(railsS)
base=base.cut(place(win)).cut(place(rec)).cut(place(thr)).cut(place(txt))
pre=base.intersect(cq.Workplane("XY").box(400,400,200,centered=(True,True,False)))
# USB slot in back wall (Uno USB jack centre maps to x=11.4)
UX=11.4
base=base.cut(cq.Workplane("XY").box(18,40,24,centered=(True,False,False)).translate((UX,92,0)))
# trim anything below the bed
base=base.intersect(cq.Workplane("XY").box(400,400,200,centered=(True,True,False)))
# ---- core cup (print in white): friction-fits up into the collar under the light window
cupH=31
cup=cq.Workplane("XY").circle(CUPR).extrude(cupH).faces(">Z").shell(-1.6)
cup=cup.cut(cq.Workplane("XY").box(12,20,22).translate((0,CUPR,cupH-11)))   # slot where the strand enters
ped=cup
# ---- clear spoke insert: drops into the ledge, flush with the pedestal top
ins=cq.Workplane("XY").circle(WIN+2.5-0.2).circle(WIN-0.3).extrude(2.9)
for ang in (0,60,120):
    ins=ins.union(cq.Workplane("XY").box(2*WIN,3,2.9,centered=(True,True,False)).rotate((0,0,0),(0,0,1),ang))
# ---- hole plug (24 needed): press into an arc hole after the strand is threaded; the slit lets the wire slide in sideways
CH=3.0   # wire channel width: adjust after measuring the real wire
plug=cq.Workplane("XY").circle(10/2-0.15).extrude(10).faces(">Z").workplane().circle(6.5).extrude(1.6)
plug=plug.edges("<Z").chamfer(0.6)
plug=plug.cut(cq.Workplane("XY").circle(CH/2).extrude(14))
plug=plug.cut(cq.Workplane("XY").box(CH*0.8,10,14,centered=(True,False,False)))
plug=plug.rotate((0,0,0),(1,0,0),180).translate((0,0,11.6))   # flange down for printing
# ---- bottom cover from the base's footprint
slab=pre.intersect(cq.Workplane("XY").box(400,400,0.4,centered=(True,True,False)))
f=slab.faces("<Z").val()
outer=f.outerWire(); inners=f.innerWires()
plate=cq.Workplane("XY").add(cq.Face.makeFromWires(outer)).wires().toPending().extrude(-2.4)
inn=max(inners,key=lambda w:cq.Face.makeFromWires(w).Area())
lipO=inn.offset2D(-0.3)[0]; lipI=inn.offset2D(-2.1)[0]
lip=cq.Workplane("XY").add(cq.Face.makeFromWires(lipO,[lipI])).wires().toPending().extrude(4)
lip=lip.cut(cq.Workplane("XY").box(22,40,10,centered=(True,False,False)).translate((UX,90,0)))
cover=plate.union(lip)
YB=96
uno=[(13.97,2.54),(15.24,50.8),(66.04,7.62),(66.04,35.56)]
peg=[(uy-26.67,YB-ux) for ux,uy in uno]
cover=cover.union(cq.Workplane("XY").pushPoints(peg).circle(3).extrude(5))
cover=cover.union(cq.Workplane("XY").workplane(offset=5).pushPoints(peg).circle(1.45).extrude(3))
cover=cover.cut(cq.Workplane("XY").box(26,12,6).translate((60,-60,-2.4)))   # finger notch
out="/home/user/event-horizon-lab/print/"
import os
for old in ["cygnus-pedestal"]:
    for ext in ("step","stl"):
        p=out+old+"."+ext
        if os.path.exists(p): os.rename(p,"/tmp/claude-0/s/014534361041/scratchpad/old-puck-"+old+"."+ext)
for n,s in [("volcano-base",base),("core-cup",ped),("bottom-cover",cover),("spoke-insert-CLEAR",ins),("hole-plug",plug)]:
    cq.exporters.export(s,out+f"cygnus-{n}.step"); cq.exporters.export(s,out+f"cygnus-{n}.stl",tolerance=0.05,angularTolerance=0.1)
    bb=s.val().BoundingBox(); print(n,round(bb.xlen,1),round(bb.ylen,1),round(bb.zlen,1),"vol cm3",round(s.val().Volume()/1000,1),"valid",s.val().isValid(),"solids",len(s.solids().vals()))
