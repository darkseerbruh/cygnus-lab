import cadquery as cq, math
W=3.0            # wire width guess: same number as the hole plug, change after measuring
N=6              # arcs per dome
D=24             # crown diameter
CAP=3            # solid cap on top
STACK=N*W+0.5    # room for all 6 wires stacked where they cross
H=CAP+STACK
c=cq.Workplane("XY").circle(D/2).extrude(H)
c=c.faces(">Z").edges().fillet(1.2)
for k in range(N):
    slot=cq.Workplane("XY").box(D+4,W+0.2,STACK*2,centered=(True,True,True)).rotate((0,0,0),(0,0,1),180*k/N)
    c=c.cut(slot)                          # slots open from the bottom, up to the cap
c=c.edges("<Z").chamfer(0.4)
# small dome on the cap
c=c.union(cq.Workplane("XY").workplane(offset=H).sphere(6).intersect(cq.Workplane("XY").workplane(offset=H).circle(7).extrude(4)))
c=c.rotate((0,0,0),(1,0,0),180)          # print cap-down
bb=c.val().BoundingBox(); c=c.translate((0,0,-bb.zmin))
out="/home/user/event-horizon-lab/print/cygnus-crown-clip-CLEAR"
cq.exporters.export(c,out+".step"); cq.exporters.export(c,out+".stl",tolerance=0.03,angularTolerance=0.1)
bb=c.val().BoundingBox(); print("crown",round(bb.xlen,1),round(bb.ylen,1),round(bb.zlen,1),"valid",c.val().isValid(),"solids",len(c.solids().vals()))
