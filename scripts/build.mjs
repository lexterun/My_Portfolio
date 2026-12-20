import {cp, mkdir, rm} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});
await mkdir('dist/vendor',{recursive:true});
await Promise.all(['index.html','styles.css','script.js','robots.txt','sitemap.xml','assets'].map(path => cp(path, 'dist/'+path,{recursive:true})));
await cp('node_modules/gsap/dist/gsap.min.js','dist/vendor/gsap.min.js');
console.log('Built portfolio: dist/');
