uniform vec3 uBackground;
uniform vec3 uSphereColor;

varying vec3 vNoise;
varying vec3 vNormal;
varying vec4 vWorldPosition;

void main() {
   vec3 normal = normalize(vNormal);
   vec3 n = normalize(vNoise * 0.5 + 0.5);

   
   vec3 finalColor = uSphereColor * dot(uSphereColor, normal) * n;
   
   
   gl_FragColor = vec4(finalColor, 1.0);
}