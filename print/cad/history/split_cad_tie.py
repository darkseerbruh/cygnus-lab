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
# screen pod (same as before)
PW,PD,PHt,W2=130,32,50,2.4
LX=-16
pod=cq.Workplane("XY").box(PW,PD,PHt,centered=(True,False,False)).edges("|Y and >Z").fillet(4)
void=cq.Workplane("XY").box(PW-2*W2,80,PHt-W2+30,centered=(True,False,False)).translate((0,W2,-30))
win=cq.Workplane("XY").box(72.5,10,25.5).translate((LX,0,29.6))
# 45-degree chamfer above the window inside the wall so its top edge needs no support
winch=cq.Workplane("YZ").polyline([(-1,29.6+12.75),(W2+1,29.6+12.75),(W2+1,29.6+12.75+W2+2)]).close().extrude(72.5).translate((LX-36.25,0,0))
rec=cq.Workplane("XZ").center(44,29.6).circle(9).extrude(-1.2)
thr=cq.Workplane("XZ").center(44,29.6).circle(4.5).extrude(-6)
txt=cq.Workplane("XZ").center(LX,8).text("CYGNUS LAB",6.5,-0.8,kind="bold",halign="center",valign="center")
rails=None
for sx in (-1,1):
    ex=LX+sx*40.3
    side=cq.Workplane("XY").box(2.4,4.2,PHt-W2-8,centered=(True,False,False)).translate((ex+sx*1.2,W2,8))
    lip=cq.Workplane("XY").box(4.4,1.8,PHt-W2-8,centered=(True,False,False)).translate((ex-sx*0.8,W2+2.2,8))
    rails=side.union(lip) if rails is None else rails.union(side).union(lip)
place=lambda s: s.rotate((0,0,0),(1,0,0),-24).translate((0,-118,0))
shell=shell.union(place(pod)).cut(place(void)).union(place(rails))
shell=shell.cut(place(win)).cut(place(winch)).cut(place(rec)).cut(place(thr)).cut(place(txt))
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
shell=shell.union(tie).union(ears)
# ===== TOP DECK: flat plate + purple rim + pedestal, printed flat side down (z=0 is the deck underside)
DR=RT-WALL-0.4      # 90.6, drops inside the wall onto the ledge
deck=cq.Workplane("XY").circle(DR).extrude(DK_T)
RIN,ROUT,RIMH=76.5,DR-0.2,9
rim=cq.Workplane("XY").workplane(offset=DK_T).circle(ROUT).circle(RIN).extrude(RIMH).faces(">Z").edges().fillet(3)
deck=deck.union(rim)
WIN=28; PR=48; PH=14
ped=cq.Workplane("XY").workplane(offset=DK_T).circle(PR).extrude(PH).faces(">Z").edges().fillet(2)
deck=deck.union(ped)
_ri,_ro=WIN+2.4,PR-2.4; _zt=DK_T+PH-6; _zm=(_ri+_ro)/2; _z1=_zt-(_ro-_ri)/2
deck=deck.cut(cq.Workplane("XZ").polyline([(_ri,-1),(_ro,-1),(_ro,_z1),(_zm,_zt),(_ri,_z1)]).close().revolve(360,(0,0,0),(0,1,0)))   # hollow ring with 45-degree peaked roof: no supports
deck=deck.cut(cq.Workplane("XY").workplane(offset=-1).circle(WIN).extrude(DK_T+PH+5))                         # light window
deck=deck.cut(cq.Workplane("XY").workplane(offset=DK_T+PH-3).circle(WIN+2.5).extrude(5))                      # ledge for the clear spoke insert
HOLE=10
outer=[(84*math.cos(math.radians(15+30*k)),84*math.sin(math.radians(15+30*k))) for k in range(12)]
inner=[(64*math.cos(math.radians(30*k)),64*math.sin(math.radians(30*k))) for k in range(12)]
deck=deck.cut(cq.Workplane("XY").workplane(offset=-1).pushPoints(outer+inner).circle(HOLE/2).extrude(DK_T+RIMH+5))
# ===== CORE CUP: 45-degree shoulder up to a neck that pushes into the light window from below
CUPR=35.5; NECK=WIN-0.25; cupH=23
prof=[(0,0),(CUPR,0),(CUPR,cupH),(NECK,cupH+(CUPR-NECK)),(NECK,cupH+(CUPR-NECK)+5),(0,cupH+(CUPR-NECK)+5)]
cup=cq.Workplane("XZ").polyline(prof).close().revolve(360,(0,0,0),(0,1,0))
inn=[(0,1.6),(CUPR-1.6,1.6),(CUPR-1.6,cupH),(NECK-1.6,cupH+(CUPR-NECK)),(NECK-1.6,cupH+(CUPR-NECK)+6),(0,cupH+(CUPR-NECK)+6)]
cup=cup.cut(cq.Workplane("XZ").polyline(inn).close().revolve(360,(0,0,0),(0,1,0)))
cup=cup.cut(cq.Workplane("XY").box(12,20,14).translate((0,CUPR,cupH-7)))   # strand slot
# ===== BOTTOM COVER (unchanged footprint)
slab=pre.intersect(cq.Workplane("XY").box(400,400,0.4,centered=(True,True,False)))
f=slab.faces("<Z").val(); outerW=f.outerWire(); innW=max(f.innerWires(),key=lambda w:cq.Face.makeFromWires(w).Area())
plate=cq.Workplane("XY").add(cq.Face.makeFromWires(outerW)).wires().toPending().extrude(-2.4)
lipO=innW.offset2D(-0.3)[0]; lipI=innW.offset2D(-2.1)[0]
lip=cq.Workplane("XY").add(cq.Face.makeFromWires(lipO,[lipI])).wires().toPending().extrude(4)
lip=lip.cut(cq.Workplane("XY").box(22,40,10,centered=(True,False,False)).translate((UX,90,0)))
cover=plate.union(lip)
YB=96; uno=[(13.97,2.54),(15.24,50.8),(66.04,7.62),(66.04,35.56)]
peg=[(uy-26.67,YB-ux) for ux,uy in uno]
cover=cover.union(cq.Workplane("XY").pushPoints(peg).circle(3).extrude(5)).union(cq.Workplane("XY").workplane(offset=5).pushPoints(peg).circle(1.45).extrude(3))
cover=cover.cut(cq.Workplane("XY").box(26,12,6).translate((60,-60,-2.4)))
out="/tmp/claude-0/s/014534361041/scratchpad/tie/"
old=out+"cygnus-volcano-base-UNUSED"
for ext in ("stl","step"):
    if os.path.exists(old+"."+ext): os.rename(old+"."+ext,"/tmp/claude-0/s/014534361041/scratchpad/old-onepiece-volcano-base."+ext)
for n,s in [("volcano-body",shell)]:
    cq.exporters.export(s,out+f"cygnus-{n}.step"); cq.exporters.export(s,out+f"cygnus-{n}.stl",tolerance=0.05,angularTolerance=0.1)
    bb=s.val().BoundingBox(); print(n,round(bb.xlen,1),round(bb.ylen,1),round(bb.zlen,1),"zmin",round(bb.zmin,1),"vol",round(s.val().Volume()/1000,1),"valid",s.val().isValid(),"solids",len(s.solids().vals()))
