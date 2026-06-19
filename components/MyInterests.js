import{j as e}from"../assets/jsx-runtime.js";import{m as s}from"../assets/proxy.js";import{c as t}from"../assets/createLucideIcon.js";import{M as i}from"../assets/moon.js";/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l=[["path",{d:"M6 3h12l4 6-10 13L2 9Z",key:"1pcd5k"}],["path",{d:"M11 3 8 9l4 13 4-13-3-6",key:"1fcu3u"}],["path",{d:"M2 9h20",key:"16fsjt"}]],p=t("gem",l);/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],m=t("layers",d);/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",key:"nnexq3"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",key:"mt58a7"}]],h=t("leaf",u),x={Moon:i,Leaf:h,Layers:m,Gem:p};function j({title:r,items:n}){return e.jsxs("div",{className:"w-full max-w-5xl mx-auto mt-32 mb-24 px-6 text-center",children:[e.jsx(s.h2,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},className:"font-witchy-alt text-3xl text-moonlight-200 mb-12",children:r}),e.jsx("div",{className:"flex flex-wrap justify-center gap-8",children:n.map((o,a)=>{const c=x[o.icon]||i;return e.jsxs(s.div,{initial:{opacity:0,scale:.9},whileInView:{opacity:1,scale:1},viewport:{once:!0},transition:{delay:a*.1},className:"flex flex-col items-center gap-4 group",children:[e.jsx("div",{className:"w-20 h-20 rounded-full border border-turquoise-900/50 bg-midnight-800/40 flex items-center justify-center group-hover:border-turquoise-400 group-hover:shadow-[0_0_20px_rgba(64,224,208,0.2)] transition-all duration-500",children:e.jsx(c,{className:"text-turquoise-600 group-hover:text-turquoise-400 transition-colors",size:32})}),e.jsx("span",{className:"font-witchy text-moonlight-300 tracking-widest uppercase text-sm",children:o.name})]},a)})})]})}export{j as M};
