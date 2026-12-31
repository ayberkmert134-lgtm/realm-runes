/* Realm & Runes 3B — ACES film tonlaması ve renk düzeni (gölgede serin, ışıkta ılık, hafif doygunluk). three.js ACES eğrisi (Stephen Hill uyarlaması, MIT) üstüne kurulur */
import * as T from 'three';
const C = T.ShaderChunk, eski = 'vec3 CustomToneMapping( vec3 color ) { return color; }';
if (C.tonemapping_pars_fragment.includes(eski)) C.tonemapping_pars_fragment = C.tonemapping_pars_fragment.replace(eski, `vec3 CustomToneMapping( vec3 color ) {
  vec3 c = ACESFilmicToneMapping( color * vec3( 1.02, 1.0, .985 ) ); float l = dot( c, vec3( .2126, .7152, .0722 ) );
  c = mix( vec3( l ), c, 1.13 ); c *= mix( vec3( .955, .985, 1.06 ), vec3( 1.03, 1.0, .955 ), smoothstep( .02, .62, l ) ); c = pow( max( c, 0. ), vec3( .955 ) ) ; return clamp( c, 0., 1. ); }`);
export const renkKur = (re, p = .95) => { re.toneMapping = T.CustomToneMapping; re.toneMappingExposure = p; };
