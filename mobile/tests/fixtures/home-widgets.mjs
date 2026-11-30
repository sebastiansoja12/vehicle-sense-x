export const state={available:false,updates:[],failKind:null};
export function requireOptionalNativeModule(name){if(name!=='ExpoWidgets')throw new Error('Unexpected native module');return state.available?{}:null;}
