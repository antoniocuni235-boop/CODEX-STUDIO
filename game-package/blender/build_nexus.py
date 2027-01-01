import bpy, math
# Esegui in Blender > Scripting. Crea struttura base 90x70m, balconi, scale, 30 postazioni.
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete()
def box(name,loc,scale,mat=None):
 bpy.ops.mesh.primitive_cube_add(location=loc); o=bpy.context.object; o.name=name; o.dimensions=scale
 if mat: o.data.materials.append(mat)
 return o
def material(name,color,rough=.45,metal=0):
 m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*color,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; return m
marble=material('Marmo Nexus',(.88,.84,.76),.22,.05); gold=material('Oro',(.72,.52,.18),.28,.85); glass=material('Vetro',(.55,.85,1),.05,.1); dark=material('PC',(.02,.04,.07),.3,.3)
box('Pavimento',(0,0,-.25),(90,70,.5),marble); box('Parete fondo',(0,35,7),(92,1,14),marble); box('Vetrata mare',(0,-35,7),(92,.25,13),glass)
for level in range(3):
 box(f'Balcone {level+1}',(0,29-level*3,4.2+level*4),(84,5,.35),marble)
 for s in range(18): box(f'Scala L{level+1} {s+1}',(-40+s*.62,24-level*3,.18+s*.22),(1.1,3.2,.28),gold)
for i in range(30):
 x=-36+(i%10)*8; y=-8+(i//10)*10; box(f'Scrivania {i+1:02d}',(x,y,.75),(4.6,1.8,.25),dark); box(f'Monitor {i+1:02d}',(x,y-.45,1.65),(2.5,.12,1.35),dark); box(f'Sedia {i+1:02d}',(x,y+1.3,.65),(.8,.8,1.3),dark)
print('Nexus Blender base creata: esporta FBX/glTF verso Unreal.')
