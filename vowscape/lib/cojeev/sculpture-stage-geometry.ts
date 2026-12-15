import type { SculptureGeometry } from "@/lib/cojeev/sculpture-geometry";
import { sculptureNumber } from "@/lib/cojeev/sculpture-raster";
export function orientSculptureTriangles(mesh:SculptureGeometry){
  const indices=Uint16Array.from(mesh.triangles),p=mesh.positions,n=mesh.normals;
  const read=(values:Uint16Array|Float32Array,index:number)=>{const value=values[index];if(value===undefined)throw new Error('Invalid sculpture geometry');return value};
  for(let i=0;i<indices.length;i+=3){const a=read(indices,i)*3,b=read(indices,i+1)*3,c=read(indices,i+2)*3,ux=read(p,b)-read(p,a),uy=read(p,b+1)-read(p,a+1),uz=read(p,b+2)-read(p,a+2),vx=read(p,c)-read(p,a),vy=read(p,c+1)-read(p,a+1),vz=read(p,c+2)-read(p,a+2);
    const dot=(uy*vz-uz*vy)*(read(n,a)+read(n,b)+read(n,c))+(uz*vx-ux*vz)*(read(n,a+1)+read(n,b+1)+read(n,c+1))+(ux*vy-uy*vx)*(read(n,a+2)+read(n,b+2)+read(n,c+2));
    if(dot<0){const second=read(indices,i+1),third=read(indices,i+2);indices[i+1]=third;indices[i+2]=second;}
  }return indices;
}
export function materialPixelSize(width:number,height:number,dpr:number){
  const cssWidth=sculptureNumber(width,1,1,20000),cssHeight=sculptureNumber(height,1,1,20000);
  const ratio=Math.min(sculptureNumber(dpr,1,.1,1.5),2048/Math.max(cssWidth,cssHeight),Math.sqrt(1000000/(cssWidth*cssHeight)));
  return {cssWidth,cssHeight,ratio,width:Math.max(1,Math.floor(cssWidth*ratio)),height:Math.max(1,Math.floor(cssHeight*ratio))};
}
