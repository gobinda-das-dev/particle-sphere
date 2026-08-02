
uniform vec3 uC1;
uniform vec3 uC2;

varying vec3 vNoise;
varying vec3 vNormal;
varying vec4 vWorldPosition;

const vec3 LUM = vec3(0.299, 0.587, 0.114);

void main() {
   vec3 normal = normalize(vNormal);
   
   vec3 n = vNoise * 0.5 + 0.5;
   float brightness = dot(n, LUM);
   brightness = smoothstep(0.2, 0.7, brightness);

   float z = vWorldPosition.z * 0.5 + 0.5;
   z = smoothstep(1.0, 2.0, z);

   vec3 finalColor = mix(uC1, uC2, brightness);
   finalColor *= dot(finalColor, normal);
   
   float alpha = dot(finalColor, LUM);

   float d = length(gl_PointCoord.xy - vec2(0.5));
   alpha *= smoothstep(0.5, 0.0, d);


   gl_FragColor = vec4(finalColor, alpha);
}