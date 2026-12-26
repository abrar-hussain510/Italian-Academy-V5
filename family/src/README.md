The 3D family page. These are the sources; the app loads the built file `family/family.js`.

Build: `npm i three@0.170.0 esbuild` in a folder outside the repository, then
`npx esbuild family/src/main.js --bundle --minify --format=iife --outfile=family/family.js` with NODE_PATH pointing at its node_modules.

Every new Italian sentence in people.js or main.js also needs a recording in `family/voice-<name>.json` (sentence -> mp3 in base64). Without one, the phone voice reads it. Long talks are written in src/talks.txt and turned into talks.json; their recordings are in `family/talk-<level>-<name>.json`.
Voices: Kokoro v1.0 (Apache 2.0). 3D: three.js (MIT).
