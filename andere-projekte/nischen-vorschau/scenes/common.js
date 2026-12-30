import * as THREE from 'three';
export {THREE};
export function setup({bg=0x87ceeb, fov=40, shadows=true}={}){
  const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  r.setPixelRatio(1); r.setSize(1080,1920);
  r.shadowMap.enabled=shadows; r.shadowMap.type=THREE.PCFSoftShadowMap;
  r.toneMapping=THREE.ACESFilmicToneMapping; r.outputColorSpace=THREE.SRGBColorSpace;
  document.body.prepend(r.domElement);
  const scene=new THREE.Scene(); scene.background=new THREE.Color(bg);
  const cam=new THREE.PerspectiveCamera(fov,1080/1920,0.1,500);
  return {r,scene,cam};
}
export function sun(scene,pos=[10,20,10],i=2.2,size=30){
  const d=new THREE.DirectionalLight(0xffffff,i); d.position.set(...pos); d.castShadow=true;
  d.shadow.mapSize.set(2048,2048); const c=d.shadow.camera; c.left=-size;c.right=size;c.top=size;c.bottom=-size;c.far=120; d.shadow.bias=-0.0005;
  scene.add(d); return d;
}
export function box(w,h,d,color,opts={}){
  const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color,roughness:opts.rough??0.6,metalness:opts.metal??0,emissive:opts.emissive??0x000000,emissiveIntensity:opts.ei??1}));
  m.castShadow=true;m.receiveShadow=true;return m;
}
export function done(){ window.__ready=true; }
