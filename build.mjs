import {build} from 'esbuild';
import {readFile,writeFile} from 'node:fs/promises';
const help=await build({entryPoints:['main.tsx'],bundle:true,format:'iife',target:'es2022',minify:true,write:false});
const js=help.outputFiles[0].text.replaceAll('</script','<\\/script');
const css=await readFile('style.css','utf8');
await writeFile('Price-Unit-Guard.html','<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; connect-src \'none\'; form-action \'none\'; base-uri \'none\'"><title>Price Unit Guard | کنترل واحد مبلغ</title><style>'+css+'</style><div id="root"></div><script>'+js+'</script></html>');
