uniform float uRandomNumber;
uniform float time;
uniform float uScale;
uniform float uDetail;

varying vec3 vNoise;
varying vec3 vNormal;
varying vec4 vWorldPosition;


#include '../utils/perlin-noise-3d.glsl'

void main() {
   vec3 pos = position;
   float scale = uScale;

   vec3 _normal = normal * uDetail;

   vec3 n = vec3(
      cnoise(vec4(_normal, time)),
      cnoise(vec4(_normal + 645.0, time)),
      cnoise(vec4(_normal + 2324.0, time))
   ) * scale;

   pos += n;
   
   
   
   gl_PointSize = 5.0;
   gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(pos, 1.0);

   // varyings
   vNoise = n * 2.0;
   vNormal = normalize(normalMatrix * normal);
   vWorldPosition = modelMatrix * vec4(pos, 1.0);
}