import {render as legacy} from './app.mjs?v=2.0';
import {mount} from './v2-ui.mjs';
let navigating=false;const navigate=()=>{if(navigating)return;navigating=true;try{mount(location.hash.slice(1),legacy);window.scrollTo(0,0)}catch(error){const node=document.querySelector('#toast');node.textContent='Workspace could not open: '+error.message;node.style.display='block'}finally{navigating=false}};
window.onhashchange=navigate;window.addEventListener('ap-legacy-rendered',()=>{if(!navigating)setTimeout(navigate,0)});
document.querySelector('#clear').textContent='Settings & backups';
document.querySelector('#clear').onclick=()=>{location.hash='settings'};
navigate();
