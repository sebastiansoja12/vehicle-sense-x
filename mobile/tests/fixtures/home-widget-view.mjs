import {state} from './home-widgets.mjs';
const kind=new URL(import.meta.url).searchParams.get('kind');
export default {updateSnapshot(props){if(state.failKind===kind)throw new Error('native update failed');state.updates.push({kind,props});}};
