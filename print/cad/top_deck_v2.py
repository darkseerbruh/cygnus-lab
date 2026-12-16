# Top deck v2 (Dec 16): the pedestal is SOLID. v1 hollowed it into a ring with two 2.4 mm walls and a 45-degree
# peaked roof starting 3.4 mm up; black PLA curled on that roof, the nozzle caught it, and the centre turned to spaghetti.
# The slicer's infill already keeps the pedestal light, so the hollow only added overhangs. Now every wall goes straight up.
# Same outside size, same 24 holes, same window and spoke-insert ledge. Printed flat side down (z=0 is the underside).
import cadquery as cq, math, sys
RT=94; WALL=3.0; DK_T=3
DR=RT-WALL-0.4                      # 90.6: drops inside the body wall onto the ledge
deck=cq.Workplane("XY").circle(DR).extrude(DK_T)
RIN,ROUT,RIMH=76.5,DR-0.2,9
deck=deck.union(cq.Workplane("XY").workplane(offset=DK_T).circle(ROUT).circle(RIN).extrude(RIMH).faces(">Z").edges().fillet(3))
WIN=28; PR=48; PH=14
deck=deck.union(cq.Workplane("XY").workplane(offset=DK_T).circle(PR).extrude(PH).faces(">Z").edges().fillet(2))
deck=deck.cut(cq.Workplane("XY").workplane(offset=-1).circle(WIN).extrude(DK_T+PH+5))                    # light window
deck=deck.cut(cq.Workplane("XY").workplane(offset=DK_T+PH-3).circle(WIN+2.5).extrude(5))                 # ledge for the clear spoke insert
HOLE=10
outer=[(84*math.cos(math.radians(15+30*k)),84*math.sin(math.radians(15+30*k))) for k in range(12)]
inner=[(64*math.cos(math.radians(30*k)),64*math.sin(math.radians(30*k))) for k in range(12)]
deck=deck.cut(cq.Workplane("XY").workplane(offset=-1).pushPoints(outer+inner).circle(HOLE/2).extrude(DK_T+RIMH+5))
out=sys.argv[1] if len(sys.argv)>1 else "."
cq.exporters.export(deck,out+"/cygnus-top-deck-v2-dec16.stl",tolerance=0.05,angularTolerance=0.1)
cq.exporters.export(deck,out+"/cygnus-top-deck-v2-dec16.step")
bb=deck.val().BoundingBox(); print("top-deck v2",round(bb.xlen,1),round(bb.ylen,1),round(bb.zlen,1),"vol cm3",round(deck.val().Volume()/1000,1),"valid",deck.val().isValid(),"solids",len(deck.solids().vals()))
