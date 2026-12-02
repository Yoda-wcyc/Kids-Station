// 首頁 3D 學習島（island3d.js）用的 three.js 子集：共用方塊世界的 three 0.186.1＋esbuild（game/hero-world/src/node_modules），只打包用得到的類別。
// 用法：node vendor/build-three.mjs → vendor/three-island.js（全域 THREE；island3d.js 用 ?v=<three 版本> 載入，升版要一起改）
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import path from 'path';
const here = path.dirname(fileURLToPath(import.meta.url)), hw = path.join(here, '..', 'game', 'hero-world', 'src');
const esbuild = createRequire(path.join(hw, 'package.json'))('esbuild');
const names = 'WebGLRenderer Scene PerspectiveCamera Color Vector3 Vector2 Matrix4 Euler Quaternion BufferGeometry Float32BufferAttribute BoxGeometry CylinderGeometry ConeGeometry SphereGeometry CircleGeometry TorusGeometry Mesh Group MeshToonMaterial MeshBasicMaterial DataTexture RedFormat NearestFilter HemisphereLight DirectionalLight Raycaster DoubleSide Points PointsMaterial AdditiveBlending REVISION';
await esbuild.build({
  stdin: { contents: `export { ${names.split(' ').join(', ')} } from 'three';`, resolveDir: hw, sourcefile: 'three-island.js' },
  bundle: true, format: 'iife', globalName: 'THREE', minify: true, legalComments: 'none', target: 'es2019',
  banner: { js: '/* three.js 0.186.1 (MIT, https://threejs.org) 子集，vendor/build-three.mjs 產生，不要手改 */' },
  outfile: path.join(here, 'three-island.js')
});
console.log('built vendor/three-island.js');
