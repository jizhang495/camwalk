// Opaque street-facing panes. U runs in metres to the viewer's right,
// with zero opposite a sash centre. V is the gap to the facing building.
// Intersect its approximate plane before the courtyard probe's skyline warp.
export const streetReflection = `
  vec3 facing=inverseTransformDirection(normal,viewMatrix);
  float incidence=dot(trueRay.xz,facing.xz);
  vec2 slope=vec2(dot(trueRay.xz,vec2(facing.z,-facing.x)),trueRay.y)/max(.14,incidence);
  vec2 hit=vec2(vStreetWindow.x,aboveStreet)+slope*vStreetWindow.y;

  // Measure the footprint before folding the elevation into bays. Keep
  // the probe alone beyond the eaves, along the street and at long range.
  vec2 pixel=fwidth(hit);
  float span=max(pixel.x,pixel.y);
  float weight=smoothstep(.16,.43,incidence)*(1.-smoothstep(.04,.25,abs(facing.y)));
  weight*=smoothstep(.15,.85,hit.y)*(1.-smoothstep(8.4,10.4,hit.y));
  weight*=1.-smoothstep(.055,.21,span);

  // The pale shops have deeper ground floors than the stone range.
  // Keep the floor level across each frontage and offset its upper lights.
  float bay=floor(hit.x/2.58+.5);
  float front=fract(.5+.327*floor((bay+1.)/3.));
  float shop=step(.23,abs(front-.5));
  float pitch=2.61+shop*(1.02+.56*front);
  float row=floor((hit.y-1.87)/pitch+.5);
  float low=1.-step(.5,row);
  float seed=fract(.5+.723*bay);
  vec2 p=hit-vec2(2.58*bay,1.87+pitch*row);
  p.x+=.23*(seed-.5)+.62*shop*(1.-low)-.09;
  vec2 size=vec2(.395+.165*seed,.65+.19*low)+shop*low*vec2(.25,.02+.19*front);
  float aa=.008+.55*span;
  vec2 d=abs(p)-size;
  float opening=1.-smoothstep(-aa,aa,max(d.x,d.y));

  // Continue the ray through a recessed reveal to the moving sash bars.
  vec2 back=p+.19*slope;
  vec2 inset=abs(back)-size+.052;
  float pane=opening*(1.-smoothstep(-aa,aa,max(inset.x,inset.y)));
  float line=min(abs(abs(back.x)-.33*size.x),abs(back.y-.05+.69*low));
  float fine=1.-smoothstep(.018,.062,span);
  float bars=pane*(1.-smoothstep(.01-aa,.01+aa,line))*fine;
  float glint=(opening-pane)*smoothstep(-.076-aa,-.018+aa,-p.x-size.x);
  float shade=fract(.32+.341*bay+.613*row+.173*bay*row);
  float ledge=1.-smoothstep(.042-aa,.042+aa,abs(p.y+size.y+.076));
  float fascia=shop*(1.-smoothstep(.09,.16,abs(hit.y-3.34)));
  float occlusion=.56*opening+(.41-(.27*shade+.16*shop)*low)*pane;
  float shadow=clamp(occlusion+.64*ledge+.52*fascia,0.,.97);

  // Let a little of the warm masonry show through the cool sky tint.
  // Break up the sill runoff and fade the courses with the glazing bars.
  vec2 bond=hit*vec2(1.47,3.14);
  float course=floor(bond.y);
  bond.x+=.5*course;
  float block=floor(bond.x);
  float stone=fract(.78*block+.17*course+.128*block*course)-.5;
  vec2 joint=abs(fract(bond)-.5);
  stone*=1.-smoothstep(.42-2.*span,.5,max(joint.x,joint.y));
  vec2 drip=abs(fract(hit.x*vec2(2.21,5.73)+hit.y*vec2(.14,-.21))-.5);
  float stain=max(0.,.61-drip.x-drip.y)*max(0.,1.-2.9*abs(p.y+.94));
  float wash=1.-.23*shop*front+fine*(.29*stone-.67*stain);
  vec3 tint=vec3(1.02,.98,.86-.12*shop)*wash;
  diffuseColor.rgb*=mix(vec3(1.),tint,weight*(1.-opening))*(1.-weight*shadow);
  skyReflection*=1.-.89*weight*shadow;
  float shine=bars*(.03+.095*low)+glint*(.13+.82*low)*(.42+.58*shade);
  skyReflection+=vec3(.94,.96,1.)*shine*weight*(envMapIntensity/probeScale);
`
