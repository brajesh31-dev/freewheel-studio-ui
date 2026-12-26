const art=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
const HUBS=[['front','Front hub'],['freehub','Rear freehub'],['dynamo','Dynamo-style hub']];
export class FreewheelHubTypeSelector extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled'];#form;#v='front';
 constructor(){super();this.#form=this.attachInternals();let s=this.attachShadow({mode:'open'});s.innerHTML=`<link rel="stylesheet" href="${new URL('./hub-type-selector.css?v=1',import.meta.url)}"><section class="hubwork"><p class="serial">WHEEL / 068</p><h2>Hub category selector</h2><div class="tray">${HUBS.map(([id,title])=>`<button type="button" data-id="${id}" aria-label="${title}"><img src="${art(id)}" alt=""><span>${title}</span></button>`).join('')}</div><output aria-live="polite"></output><small>Local sample catalog categories; no compatibility decisions.</small></section>`;for(let b of s.querySelectorAll('button'))b.onclick=()=>{this.value=b.dataset.id;this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}}
 get value(){return this.#v}set value(v){if(HUBS.some(x=>x[0]===v)){this.#v=v;this.#paint()}}connectedCallback(){this.#paint()}attributeChangedCallback(){if(this.shadowRoot)this.#paint()}formDisabledCallback(){this.#paint()}formResetCallback(){this.value='front'}formStateRestoreCallback(v){this.value=v}
 #paint(){let s=this.shadowRoot,v=this.value,d=this.hasAttribute('disabled')||this.matches(':disabled');for(let b of s.querySelectorAll('button')){b.disabled=d;b.setAttribute('aria-pressed',String(b.dataset.id===v))}s.querySelector('output').textContent=HUBS.find(x=>x[0]===v)[1];this.#form.setFormValue(v)}
}
if(!customElements.get('freewheel-hub-type-selector'))customElements.define('freewheel-hub-type-selector',FreewheelHubTypeSelector);
