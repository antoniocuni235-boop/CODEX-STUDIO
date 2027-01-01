# Houdini Python: crea nodi base acqua/cascate/particelle da rifinire nella scena.
import hou
obj=hou.node('/obj')
geo=obj.createNode('geo','Nexus_Waterfalls')
box=geo.createNode('box','water_volume'); box.parmTuple('size').set((18,10,1.2))
noise=geo.createNode('mountain','water_noise'); noise.setInput(0,box)
null=geo.createNode('null','OUT_Water'); null.setInput(0,noise); null.setDisplayFlag(True)
print('Nodi Houdini Nexus creati: collega FLIP/whitewater e cache Alembic per Unreal.')
