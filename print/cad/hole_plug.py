import cadquery as cq
CH=3.5   # wire measured 3.2 mm (Dec 15) + 0.3 clearance
plug=cq.Workplane("XY").circle(10/2-0.15).extrude(10).faces(">Z").workplane().circle(6.5).extrude(1.6)
plug=plug.edges("<Z").chamfer(0.6)
plug=plug.cut(cq.Workplane("XY").circle(CH/2).extrude(14))
plug=plug.cut(cq.Workplane("XY").box(CH*0.8,10,14,centered=(True,False,False)))   # 2.8 mm slit: the 3.2 mm wire snaps in sideways
plug=plug.rotate((0,0,0),(1,0,0),180).translate((0,0,11.6))
out="/tmp/claude-0/s/014534361041/scratchpad/wire32/cygnus-hole-plug"
cq.exporters.export(plug,out+".step"); cq.exporters.export(plug,out+".stl",tolerance=0.03,angularTolerance=0.1)
bb=plug.val().BoundingBox(); print("plug",round(bb.xlen,1),round(bb.ylen,1),round(bb.zlen,1),"zmin",round(bb.zmin,2),"valid",plug.val().isValid())
