import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname,join} from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import vm from 'node:vm';
const project=fileURLToPath(new URL('../mobile',import.meta.url)),require=createRequire(import.meta.url);
const sdk=dirname(require.resolve('expo-widgets/package.json',{paths:[project]}));
const config=JSON.parse(readFileSync(join(project,'app.json'),'utf8')).expo.plugins.find(p=>Array.isArray(p)&&p[0]==='expo-widgets')?.[1];
assert.equal(config?.enableAndroid,true,'Android widgets must be enabled.');
assert.equal(config.widgets.length,2,'Both vehicle widgets must be registered.');
const directory=mkdtempSync(join(tmpdir(),'vehiclesensex-widget-runtime-'));
function build(script,args){
 const result=spawnSync(process.execPath,[join(sdk,'scripts',script),project,...args],{cwd:project,encoding:'utf8',maxBuffer:32*1024*1024,env:{...process.env,CI:'1',EXPO_NO_TELEMETRY:'1'}});
 if(result.status!==0)throw new Error(`${script}: ${result.error?.message??result.signal??result.status}\n${(result.stdout+'\n'+result.stderr).split('\n').slice(-45).join('\n')}`);
}
try{
 for(const platform of ['ios','android']){
  const bundle=join(directory,platform+'.bundle'),registry=join(directory,platform+'.json'),layoutConfig=join(directory,platform+'-config.json');
  const widgets=config.widgets.map(w=>({name:w.name,initialLayout:w[platform]?.initialLayout}));
  assert.ok(widgets.every(w=>typeof w.initialLayout==='string'),'Every widget needs an initial platform layout.');
  writeFileSync(layoutConfig,JSON.stringify({widgets}));
  build('build-bundle.mjs',[platform,bundle]);build('build-layout-registry.mjs',[platform,registry,layoutConfig]);
  const entries=JSON.parse(readFileSync(registry,'utf8')).widgets;
  assert.deepEqual(Object.keys(entries).sort(),widgets.map(w=>w.name).sort());
  const context=vm.createContext({console,setTimeout,clearTimeout,__DEV__:false});context.global=context;
  vm.runInContext(readFileSync(bundle,'utf8'),context);
  for(const [name,entry] of Object.entries(entries)){
   assert.equal(entry.initialProps.vehicle,'VehicleSenseX','A gallery widget must start without vehicle data.');
   context.__expoWidgetLayout=vm.runInContext('('+entry.layout+')',context);
   const props={vehicle:'Runtime fixture',heading:'Saved data',value:'Fixture reading',detail:'Recorded scope',stamp:'2026-11-30T10:00:00.000Z'};
   for(const colorScheme of ['light','dark']){
    const rendered=context.__expoWidgetRender(props,{timestamp:Date.now(),colorScheme,widgetFamily:'systemSmall'}),json=JSON.stringify(rendered);
    for(const value of Object.values(props))assert.ok(json.includes(value),`${platform}/${name} lost a saved field.`);
   }
   process.stdout.write(`${platform}: ${name} rendered in the isolated SDK runtime.\n`);
  }
 }
}finally{rmSync(directory,{recursive:true,force:true});}
