var Ze="vb-theme",Oe={mode:"auto",brand:"default"},we={init(){let t=this.load();return this.apply(t),this._watchSystemPreference(),t},load(){try{let t=localStorage.getItem(Ze);return t?{...Oe,...JSON.parse(t)}:{...Oe}}catch{return{...Oe}}},save(t){let e={...this.load(),...t};try{localStorage.setItem(Ze,JSON.stringify(e))}catch{}return e},apply({mode:t="auto",brand:e="default"}={}){let i=document.documentElement;t==="auto"?delete i.dataset.mode:i.dataset.mode=t,e==="default"?delete i.dataset.theme:i.dataset.theme=e,window.dispatchEvent(new CustomEvent("theme-change",{detail:{mode:t,brand:e,effectiveMode:this.getEffectiveMode()}}))},setMode(t){let e=this.save({mode:t});this.apply(e)},setBrand(t){let e=this.save({brand:t});this.apply(e)},getEffectiveMode(){let{mode:t}=this.load();return t!=="auto"?t:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"},getState(){let{mode:t,brand:e}=this.load();return{mode:t,brand:e,effectiveMode:this.getEffectiveMode()}},toggleMode(){let t=this.getEffectiveMode()==="dark"?"light":"dark";this.setMode(t)},reset(){try{localStorage.removeItem(Ze)}catch{}this.apply(Oe)},_watchSystemPreference(){window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{let{mode:t,brand:e}=this.load();t==="auto"&&window.dispatchEvent(new CustomEvent("theme-change",{detail:{mode:t,brand:e,effectiveMode:this.getEffectiveMode()}}))})}},Ai=["layout-text","layout-reel"];Ai.forEach(t=>{customElements.get(t)||customElements.define(t,class extends HTMLElement{})});var Si=class extends HTMLElement{#t;#e;connectedCallback(){this.#t=[...this.querySelectorAll(":scope > details")],this.#e=this.#t.map(t=>t.querySelector("summary")),this.#t.length!==0&&(this.#n(),this.#a())}#n(){this.setAttribute("role","tablist"),this.#t.forEach((t,e)=>{let i=this.#e[e],n=t.querySelector(":scope > :not(summary)");if(!i||!n)return;let s=i.id||`tab-${crypto.randomUUID().slice(0,8)}`,a=n.id||`panel-${crypto.randomUUID().slice(0,8)}`;i.id=s,i.setAttribute("role","tab"),i.setAttribute("aria-controls",a),i.setAttribute("aria-selected",t.open?"true":"false"),i.setAttribute("tabindex",t.open?"0":"-1"),n.id=a,n.setAttribute("role","tabpanel"),n.setAttribute("aria-labelledby",s),i.addEventListener("keydown",o=>this.#s(o,e)),t.addEventListener("toggle",()=>this.#i(e))})}#a(){!this.#t.some(t=>t.open)&&this.#t.length>0&&(this.#t[0].open=!0,this.#r())}#i(t){this.#r(),this.dispatchEvent(new CustomEvent("tab-change",{detail:{index:t},bubbles:!0}))}#r(){this.#t.forEach((t,e)=>{let i=this.#e[e],n=t.open;i.setAttribute("aria-selected",String(n)),i.setAttribute("tabindex",n?"0":"-1")})}#s(t,e){let{key:i}=t,n;switch(i){case"ArrowRight":n=(e+1)%this.#t.length;break;case"ArrowLeft":n=(e-1+this.#t.length)%this.#t.length;break;case"Home":n=0;break;case"End":n=this.#t.length-1;break;default:return}t.preventDefault(),this.#t[n].open=!0,this.#e[n].focus()}};customElements.define("tabs-wc",Si);var _i=class vt extends HTMLElement{static#t=0;#e;#n=[];#a="Back to content";connectedCallback(){this.#e=++vt.#t,this.hasAttribute("data-back-label")&&(this.#a=this.getAttribute("data-back-label")),this.#i(),this.#r()}#i(){let e=[...document.querySelectorAll("foot-note:not([data-enhanced])")];this.#n=e.filter(i=>this.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_PRECEDING)}#r(){if(this.#n.length===0)return;let e=document.createElement("ol");this.#n.forEach((i,n)=>{let s=n+1,a=`fnref-${this.#e}-${s}`,o=`fn-${this.#e}-${s}`;this.#s(i,s,a,o);let c=this.#o(i,s,a,o);e.appendChild(c)}),this.appendChild(e)}#s(e,i,n,s){e.setAttribute("data-enhanced",""),e.id=n;let a=e.innerHTML,o=document.createElement("span");o.innerHTML=a;let c=document.createElement("a");c.href=`#${s}`,c.setAttribute("aria-describedby",s),c.textContent=`[${i}]`,e.innerHTML="",e.appendChild(o),e.appendChild(c)}#o(e,i,n,s){let a=document.createElement("li");a.id=s;let o=e.querySelector("span"),c=o?o.innerHTML:"",d=document.createElement("a");return d.href=`#${n}`,d.setAttribute("data-backref",""),d.setAttribute("aria-label",this.#a),d.textContent="↩",a.innerHTML=c+" ",a.appendChild(d),a}},Ci=class extends HTMLElement{};customElements.define("footnotes-wc",_i);customElements.define("foot-note",Ci);var Li=class extends HTMLElement{#t;#e;connectedCallback(){this.#t=[...this.querySelectorAll(":scope > details")],this.#e=this.#t.map(t=>t.querySelector("summary")),this.#t.length!==0&&this.#n()}#n(){this.#t.forEach((t,e)=>{let i=this.#e[e],n=t.querySelector(":scope > :not(summary)");if(!i||!n)return;let s=i.id||`accordion-heading-${crypto.randomUUID().slice(0,8)}`,a=n.id||`accordion-panel-${crypto.randomUUID().slice(0,8)}`;i.id=s,n.id=a,i.setAttribute("aria-expanded",t.open?"true":"false"),i.setAttribute("aria-controls",a),n.setAttribute("aria-labelledby",s),n.setAttribute("role","region"),i.addEventListener("keydown",o=>this.#i(o,e)),t.addEventListener("toggle",()=>this.#a(t,e))})}#a(t,e){this.#e[e].setAttribute("aria-expanded",t.open?"true":"false"),this.hasAttribute("data-single")&&t.open&&this.#t.forEach((i,n)=>{n!==e&&i.open&&(i.open=!1,this.#e[n].setAttribute("aria-expanded","false"))}),this.dispatchEvent(new CustomEvent("accordion-toggle",{detail:{index:e,open:t.open},bubbles:!0}))}#i(t,e){let{key:i}=t,n;switch(i){case"ArrowDown":n=(e+1)%this.#t.length;break;case"ArrowUp":n=(e-1+this.#t.length)%this.#t.length;break;case"Home":n=0;break;case"End":n=this.#t.length-1;break;default:return}t.preventDefault(),this.#e[n].focus()}open(t){t>=0&&t<this.#t.length&&(this.#t[t].open=!0)}close(t){t>=0&&t<this.#t.length&&(this.#t[t].open=!1)}toggle(t){t>=0&&t<this.#t.length&&(this.#t[t].open=!this.#t[t].open)}openAll(){this.hasAttribute("data-single")||this.#t.forEach(t=>{t.open=!0})}closeAll(){this.#t.forEach(t=>{t.open=!1})}};customElements.define("accordion-wc",Li);var Mi=class extends HTMLElement{#t=[];#e=[];static get observedAttributes(){return["data-position","data-max"]}connectedCallback(){this.setAttribute("role","region"),this.setAttribute("aria-label","Notifications"),this.setAttribute("aria-live","polite")}show(t){let{message:e,variant:i="info",duration:n=this.#r(),dismissible:s=!0,action:a,onAction:o}=t,c=this.#n({message:e,variant:i,dismissible:s,action:a,onAction:o}),d=this.#s();return this.#e.length>=d?this.#t.push({toast:c,duration:n}):this.#a(c,n),c}#n({message:t,variant:e,dismissible:i,action:n,onAction:s}){let a=document.createElement("div");a.className="toast",a.setAttribute("role","alert"),a.setAttribute("data-variant",e);let o={info:"&#9432;",success:"&#10003;",warning:"&#9888;",error:"&#10007;"};return a.innerHTML=`
      <span class="icon" aria-hidden="true">${o[e]||o.info}</span>
      <span class="message">${this.#o(t)}</span>
      ${n?`<button type="button" class="action">${this.#o(n)}</button>`:""}
      ${i?'<button type="button" class="close" aria-label="Dismiss">&#x2715;</button>':""}
    `,i&&a.querySelector(".close").addEventListener("click",()=>{this.#i(a)}),n&&s&&a.querySelector(".action").addEventListener("click",()=>{s(),this.#i(a)}),a}#a(t,e){this.appendChild(t),this.#e.push(t),requestAnimationFrame(()=>{t.setAttribute("data-state","visible")}),e>0&&(t._dismissTimer=setTimeout(()=>{this.#i(t)},e)),this.dispatchEvent(new CustomEvent("toast-show",{bubbles:!0,detail:{toast:t}}))}#i(t){if(!this.contains(t))return;t._dismissTimer&&clearTimeout(t._dismissTimer),t.setAttribute("data-state","hiding");let e=()=>{t.removeEventListener("animationend",e),t.remove();let i=this.#e.indexOf(t);if(i>-1&&this.#e.splice(i,1),this.#t.length>0){let{toast:n,duration:s}=this.#t.shift();this.#a(n,s)}this.dispatchEvent(new CustomEvent("toast-hide",{bubbles:!0,detail:{toast:t}}))};t.addEventListener("animationend",e),setTimeout(()=>{this.contains(t)&&e()},300)}dismissAll(){this.#t=[],[...this.#e].forEach(t=>this.#i(t))}#r(){let t=this.getAttribute("data-duration");return t!==null?parseInt(t,10):5e3}#s(){let t=this.getAttribute("data-max");return t!==null?parseInt(t,10):5}#o(t){let e=document.createElement("div");return e.textContent=t,e.innerHTML}};customElements.define("toast-wc",Mi);var bt=CSS.supports("anchor-name","--test"),$i=class extends HTMLElement{#t;#e;#n;#a;#i=!bt;connectedCallback(){this.#r()}disconnectedCallback(){this.#s()}#r(){if(this.#t=this.querySelector(":scope > :not(template)"),!this.#t)return;let t=this.querySelector(":scope > template[data-tooltip]"),e=this.dataset.content;if(!t&&!e)return;this.#e=document.createElement("div"),this.#e.className="tooltip",this.#e.setAttribute("role","tooltip"),this.#e.setAttribute("popover","hint"),t?this.#e.innerHTML=t.innerHTML:this.#e.textContent=e,this.#e.id=`tooltip-${crypto.randomUUID().slice(0,8)}`;let i=this.dataset.position||"top";this.#e.dataset.position=i;let n=document.createElement("span");if(n.className="tooltip-arrow",n.setAttribute("aria-hidden","true"),this.#e.appendChild(n),this.appendChild(this.#e),bt){let s=`--tooltip-anchor-${this.#e.id}`;this.#t.style.anchorName=s,this.#e.style.positionAnchor=s,this.#e.setAttribute("data-anchor","")}this.#t.setAttribute("aria-describedby",this.#e.id),this.#t.addEventListener("mouseenter",this.#o),this.#t.addEventListener("mouseleave",this.#l),this.#t.addEventListener("focus",this.#c),this.#t.addEventListener("blur",this.#d),this.#e.addEventListener("mouseenter",this.#g),this.#e.addEventListener("mouseleave",this.#l)}#s(){this.#t&&(this.#t.removeEventListener("mouseenter",this.#o),this.#t.removeEventListener("mouseleave",this.#l),this.#t.removeEventListener("focus",this.#c),this.#t.removeEventListener("blur",this.#d)),this.#e&&(this.#e.removeEventListener("mouseenter",this.#g),this.#e.removeEventListener("mouseleave",this.#l)),clearTimeout(this.#n),clearTimeout(this.#a)}#o=()=>{clearTimeout(this.#a);let t=parseInt(this.dataset.delay||"200",10);this.#n=setTimeout(()=>this.show(),t)};#l=()=>{clearTimeout(this.#n),this.#a=setTimeout(()=>this.hide(),100)};#c=()=>{clearTimeout(this.#a),this.show()};#d=()=>{clearTimeout(this.#n),this.hide()};#g=()=>{clearTimeout(this.#a)};show(){!this.#e||this.isVisible||(this.#e.showPopover(),this.#i&&this.#u(),this.dispatchEvent(new CustomEvent("tooltip-show",{bubbles:!0})))}hide(){!this.#e||!this.isVisible||(this.#e.hidePopover(),this.dispatchEvent(new CustomEvent("tooltip-hide",{bubbles:!0})))}#u(){if(!this.#t||!this.#e)return;let t=this.#t.getBoundingClientRect(),e=this.#e.getBoundingClientRect(),i=this.dataset.position||"top",n=8,s,a;switch(i){case"bottom":s=t.bottom+n,a=t.left+(t.width-e.width)/2;break;case"left":s=t.top+(t.height-e.height)/2,a=t.left-e.width-n;break;case"right":s=t.top+(t.height-e.height)/2,a=t.right+n;break;default:s=t.top-e.height-n,a=t.left+(t.width-e.width)/2;break}let o=8;a=Math.max(o,Math.min(a,window.innerWidth-e.width-o)),s=Math.max(o,Math.min(s,window.innerHeight-e.height-o)),this.#e.style.top=`${s}px`,this.#e.style.left=`${a}px`}get isVisible(){return this.#e?.matches(":popover-open")??!1}};customElements.define("tooltip-wc",$i);var Ni=class extends HTMLElement{#t;#e;#n=[];#a=-1;#i=!1;#r=!1;#s=null;connectedCallback(){this.#o()}disconnectedCallback(){this.#l()}#o(){this.#t=this.querySelector(":scope > [data-trigger]"),this.#t||(this.#t=this.querySelector(":scope > button")),this.#t&&(this.#e=this.querySelector(':scope > menu, :scope > ul[role="menu"]'),this.#e&&(this.#r=this.hasAttribute("data-hover"),this.#t.setAttribute("aria-haspopup","menu"),this.#t.setAttribute("aria-expanded","false"),this.#e.id||(this.#e.id=`dropdown-menu-${crypto.randomUUID().slice(0,8)}`),this.#t.setAttribute("aria-controls",this.#e.id),this.#e.setAttribute("role","menu"),this.#c(),this.#r?(this.addEventListener("mouseenter",this.#g),this.addEventListener("mouseleave",this.#u),this.#t.addEventListener("focus",this.#h),this.#t.addEventListener("blur",this.#m)):this.#t.addEventListener("click",this.#d),this.#t.addEventListener("keydown",this.#p),this.#e.addEventListener("keydown",this.#f),document.addEventListener("click",this.#y),document.addEventListener("keydown",this.#v)))}#l(){this.#s&&clearTimeout(this.#s),this.#t&&(this.#t.removeEventListener("click",this.#d),this.#t.removeEventListener("keydown",this.#p),this.#t.removeEventListener("focus",this.#h),this.#t.removeEventListener("blur",this.#m)),this.#e&&this.#e.removeEventListener("keydown",this.#f),this.removeEventListener("mouseenter",this.#g),this.removeEventListener("mouseleave",this.#u),document.removeEventListener("click",this.#y),document.removeEventListener("keydown",this.#v)}#c(){this.#n=Array.from(this.#e.querySelectorAll('button, a, [role="menuitem"]')).filter(t=>!t.disabled&&!t.closest('[role="separator"]')),this.#n.forEach((t,e)=>{t.setAttribute("role","menuitem"),t.setAttribute("tabindex","-1"),t.addEventListener("click",this.#w)}),this.#e.querySelectorAll('li:empty, [role="separator"], hr').forEach(t=>{t.setAttribute("role","separator")})}#d=t=>{t.stopPropagation(),this.toggle()};#g=()=>{this.#s&&(clearTimeout(this.#s),this.#s=null),this.open()};#u=()=>{this.#s=setTimeout(()=>{this.close()},100)};#h=()=>{this.#s&&(clearTimeout(this.#s),this.#s=null),this.open()};#m=t=>{this.#e?.contains(t.relatedTarget)||(this.#s=setTimeout(()=>{this.contains(document.activeElement)||this.close()},100))};#p=t=>{switch(t.key){case"ArrowDown":case"Down":t.preventDefault(),this.open(),this.#b(0);break;case"ArrowUp":case"Up":t.preventDefault(),this.open(),this.#b(this.#n.length-1);break}};#f=t=>{switch(t.key){case"ArrowDown":case"Down":t.preventDefault(),this.#b(this.#a+1);break;case"ArrowUp":case"Up":t.preventDefault(),this.#b(this.#a-1);break;case"Home":t.preventDefault(),this.#b(0);break;case"End":t.preventDefault(),this.#b(this.#n.length-1);break;case"Tab":this.close();break;case"Enter":case" ":t.preventDefault(),this.#a>=0&&this.#n[this.#a].click();break}};#y=t=>{this.#i&&!this.contains(t.target)&&this.close()};#v=t=>{t.key==="Escape"&&this.#i&&(t.preventDefault(),this.close(),this.#t?.focus())};#w=t=>{t.defaultPrevented||(this.close(),this.#t?.focus())};#b(t){this.#n.length!==0&&(t<0&&(t=this.#n.length-1),t>=this.#n.length&&(t=0),this.#a=t,this.#n[t].focus())}open(){this.#i||!this.#e||(this.#i=!0,this.setAttribute("data-open",""),this.#t?.setAttribute("aria-expanded","true"),this.#a=-1,this.#x(),this.dispatchEvent(new CustomEvent("dropdown-open",{bubbles:!0})))}close(){!this.#i||!this.#e||(this.#i=!1,this.removeAttribute("data-open"),this.#t?.setAttribute("aria-expanded","false"),this.#a=-1,this.dispatchEvent(new CustomEvent("dropdown-close",{bubbles:!0})))}toggle(){this.#i?this.close():this.open()}#x(){if(!this.#t||!this.#e)return;let t=this.getAttribute("data-position")||"bottom-start",e=this.hasAttribute("data-no-flip"),i=this.#t.getBoundingClientRect(),n=this.#e.getBoundingClientRect(),s=window.innerHeight,a=window.innerWidth,o,c,d=4;t.startsWith("top")?(o=-n.height-d,!e&&i.top+o<0&&(o=i.height+d)):(o=i.height+d,!e&&i.bottom+n.height+d>s&&(o=-n.height-d)),t.endsWith("end")?(c=i.width-n.width,i.left+c<0&&(c=0)):(c=0,i.left+n.width>a&&(c=i.width-n.width)),this.#e.style.setProperty("--dropdown-top",`${o}px`),this.#e.style.setProperty("--dropdown-left",`${c}px`)}get isOpen(){return this.#i}};customElements.define("dropdown-wc",Ni);var Ti=`
:host {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: 1.5em;
  block-size: 1.5em;
  vertical-align: middle;
  line-height: 1;
}

:host([size="xs"]) {
  inline-size: 1em;
  block-size: 1em;
}

:host([size="sm"]) {
  inline-size: 1.25em;
  block-size: 1.25em;
}

:host([size="md"]) {
  inline-size: 1.5em;
  block-size: 1.5em;
}

:host([size="lg"]) {
  inline-size: 2em;
  block-size: 2em;
}

:host([size="xl"]) {
  inline-size: 2.5em;
  block-size: 2.5em;
}

:host([size="2xl"]) {
  inline-size: 3em;
  block-size: 3em;
}

svg {
  inline-size: 100%;
  block-size: 100%;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
}

/* Error state */
:host([data-error]) {
  opacity: 0.5;
}

/* Hidden state for missing icons */
:host([hidden]) {
  display: none;
}
`,Ke=new Map,Oi=class extends HTMLElement{static get observedAttributes(){return["name","set","size","label"]}constructor(){super(),this.attachShadow({mode:"open"})}get name(){return this.getAttribute("name")||""}get set(){return this.getAttribute("set")||"lucide"}get size(){return this.getAttribute("size")||"md"}get label(){return this.getAttribute("label")}get basePath(){return this.getAttribute("base-path")||document.documentElement.dataset.iconPath||"/src/icons"}get iconPath(){return`${this.basePath}/${this.set}/${this.name}.svg`}render(){this.shadowRoot.innerHTML=`
            <style>${Ti}</style>
            <slot></slot>
        `}async loadIcon(){if(!this.name){this.setError("No icon name specified");return}let t=`${this.set}/${this.name}`;if(Ke.has(t)){this.displayIcon(Ke.get(t));return}try{let e=await fetch(this.iconPath);if(!e.ok)throw new Error(`Icon not found: ${this.name}`);let i=await e.text();if(!i.includes("<svg"))throw new Error(`Invalid SVG: ${this.name}`);Ke.set(t,i),this.displayIcon(i)}catch(e){this.setError(e.message)}}displayIcon(t){let e=new DOMParser().parseFromString(t,"image/svg+xml").querySelector("svg");if(!e){this.setError("Invalid SVG content");return}e.removeAttribute("width"),e.removeAttribute("height"),this.label?(e.setAttribute("role","img"),e.setAttribute("aria-label",this.label)):e.setAttribute("aria-hidden","true"),this.removeAttribute("data-error");let i=this.shadowRoot.querySelector("slot");i&&i.replaceWith(e)}setError(t){this.setAttribute("data-error","true"),console.warn(`icon-wc: ${t}`);let e=this.shadowRoot.querySelector("slot");e&&(e.textContent="")}connectedCallback(){this.render(),this.loadIcon()}attributeChangedCallback(t,e,i){if(e!==i&&this.isConnected){if(t==="name"||t==="set")this.render(),this.loadIcon();else if(t==="label"){let n=this.shadowRoot.querySelector("svg");n&&(i?(n.setAttribute("role","img"),n.setAttribute("aria-label",i)):(n.removeAttribute("role"),n.setAttribute("aria-hidden","true")))}}}};customElements.define("icon-wc",Oi);var Ri=class ve extends HTMLElement{static#t=[{id:"auto",name:"Auto",icon:"monitor"},{id:"light",name:"Light",icon:"sun"},{id:"dark",name:"Dark",icon:"moon"}];static#e=[{id:"default",name:"Default",hue:260},{id:"ocean",name:"Ocean",hue:200},{id:"forest",name:"Forest",hue:145},{id:"sunset",name:"Sunset",hue:25}];static#n=[{id:"modern",name:"Modern",hue:270,shape:"rounded",character:"Vibrant & elevated"},{id:"minimal",name:"Minimal",hue:240,shape:"sharp",character:"Clean & flat"},{id:"classic",name:"Classic",hue:220,shape:"subtle",character:"Serif & elegant"}];static#a=[...ve.#e,...ve.#n];static#i=200;#r;#s;#o=!1;#l=!1;#c=null;connectedCallback(){this.#l=this.getAttribute("data-variant")==="inline",this.#d(),this.#u(),this.#x(),window.addEventListener("theme-change",this.#b)}disconnectedCallback(){window.removeEventListener("theme-change",this.#b),document.removeEventListener("click",this.#m),document.removeEventListener("keydown",this.#p),this.#w()}#d(){this.#l||(this.#r=this.querySelector(":scope > [data-trigger]"),this.#r||(this.#r=this.querySelector(":scope > button")),this.#r||(this.#r=document.createElement("button"),this.#r.setAttribute("data-trigger",""),this.#r.innerHTML=`
          <x-icon name="palette" label="Theme settings"></x-icon>
        `,this.prepend(this.#r)),this.#r.setAttribute("aria-haspopup","dialog"),this.#r.setAttribute("aria-expanded","false")),this.#s=document.createElement("div"),this.#s.className="panel",this.#s.setAttribute("role","dialog"),this.#s.setAttribute("aria-label","Theme settings"),this.#l||(this.#s.id=`theme-panel-${crypto.randomUUID().slice(0,8)}`,this.#r.setAttribute("aria-controls",this.#s.id)),this.#s.innerHTML=this.#g(),this.appendChild(this.#s)}#g(){let{mode:e,brand:i}=we.getState();return`
      <fieldset class="section">
        <legend>Color Mode</legend>
        <div class="options" role="radiogroup" aria-label="Color mode">
          ${ve.#t.map(n=>`
            <label class="option">
              <input
                type="radio"
                name="theme-mode"
                value="${n.id}"
                ${e===n.id?"checked":""}
              />
              <span class="option-content">
                <x-icon name="${n.icon}"></x-icon>
                <span>${n.name}</span>
              </span>
            </label>
          `).join("")}
        </div>
      </fieldset>

      <fieldset class="section">
        <legend>Color Themes</legend>
        <div class="options options--themes" role="radiogroup" aria-label="Color theme">
          ${ve.#e.map(n=>`
            <label class="option option--theme">
              <input
                type="radio"
                name="theme-brand"
                value="${n.id}"
                ${i===n.id?"checked":""}
              />
              <span class="option-content">
                <span class="swatch" style="--swatch-hue: ${n.hue}"></span>
                <span>${n.name}</span>
              </span>
            </label>
          `).join("")}
        </div>
      </fieldset>

      <fieldset class="section">
        <legend>Personality Themes</legend>
        <div class="options options--themes" role="radiogroup" aria-label="Personality theme">
          ${ve.#n.map(n=>`
            <label class="option option--theme">
              <input
                type="radio"
                name="theme-brand"
                value="${n.id}"
                ${i===n.id?"checked":""}
              />
              <span class="option-content">
                <span class="swatch-combo">
                  <span class="swatch" style="--swatch-hue: ${n.hue}"></span>
                  <span class="shape-indicator" data-shape="${n.shape}"></span>
                </span>
                <span>${n.name}</span>
              </span>
            </label>
          `).join("")}
        </div>
      </fieldset>
    `}#u(){this.#s.querySelectorAll('input[name="theme-mode"]').forEach(e=>{e.addEventListener("change",this.#f)}),this.#s.querySelectorAll('input[name="theme-brand"]').forEach(e=>{e.addEventListener("change",this.#y)}),this.#l||(this.#r.addEventListener("click",this.#h),document.addEventListener("click",this.#m),document.addEventListener("keydown",this.#p))}#h=e=>{e.stopPropagation(),this.toggle()};#m=e=>{this.#o&&!this.contains(e.target)&&this.close()};#p=e=>{e.key==="Escape"&&this.#o&&(e.preventDefault(),this.close(),this.#r?.focus())};#f=e=>{we.setMode(e.target.value),this.#v()};#y=e=>{we.setBrand(e.target.value),this.#v()};#v(){this.#l||(this.#w(),this.#c=setTimeout(()=>{this.close(),this.#r?.focus()},ve.#i))}#w(){this.#c&&(clearTimeout(this.#c),this.#c=null)}#b=()=>{this.#x()};#x(){let{mode:e,brand:i}=we.getState(),n=this.#s.querySelector(`input[name="theme-mode"][value="${e}"]`);n&&(n.checked=!0);let s=this.#s.querySelector(`input[name="theme-brand"][value="${i}"]`);s&&(s.checked=!0)}open(){this.#l||this.#o||(this.#o=!0,this.setAttribute("data-open",""),this.#r?.setAttribute("aria-expanded","true"),requestAnimationFrame(()=>{this.#E(),this.#s.querySelector('input[type="radio"]:checked')?.focus()}),this.dispatchEvent(new CustomEvent("theme-wc-open",{bubbles:!0})))}#E(){if(!this.#r||!this.#s)return;let e=this.#r.getBoundingClientRect(),i=this.#s.getBoundingClientRect(),n=window.visualViewport||{width:window.innerWidth,height:window.innerHeight},s=n.height,a=n.width,o=8,c=16,d=s-e.bottom-c,g=e.top-c,f=e.height+o;d<i.height&&g>d?(f=-i.height-o,this.#s.dataset.position="top"):delete this.#s.dataset.position;let y=0,x=e.left+i.width+c,_=e.left+y;x>a&&(y=a-x),_+y<c&&(y=c-e.left),this.#s.style.setProperty("--panel-top",`${f}px`),this.#s.style.setProperty("--panel-left",`${y}px`)}close(){this.#l||!this.#o||(this.#w(),this.#o=!1,this.removeAttribute("data-open"),this.#r?.setAttribute("aria-expanded","false"),this.dispatchEvent(new CustomEvent("theme-wc-close",{bubbles:!0})))}toggle(){this.#o?this.close():this.open()}get isOpen(){return this.#o}};customElements.define("theme-wc",Ri);var Ii=class extends HTMLElement{#t;#e=new WeakSet;connectedCallback(){this.#n()}disconnectedCallback(){this.#a()}#n(){this.#i(),this.#t=new MutationObserver(t=>{for(let e of t)e.type==="childList"&&this.#i()}),this.#t.observe(this,{childList:!0,subtree:!0})}#a(){this.#t?.disconnect()}#i(){let t=(this.dataset.levels||"h2,h3").split(",").map(i=>i.trim()).join(","),e=this.querySelectorAll(t);for(let i of e)this.#e.has(i)||(this.#r(i),this.#e.add(i))}#r(t){if(t.closest("dialog")||(t.id||(t.id=this.#s(t.textContent)),t.querySelector(".heading-anchor")))return;let e=document.createElement("a");e.className="heading-anchor",e.href=`#${t.id}`,e.setAttribute("aria-label",`Link to ${t.textContent.trim()}`),e.innerHTML='<icon-wc name="link" size="sm"></icon-wc>',e.addEventListener("click",i=>{i.preventDefault(),this.#o(t,e)}),t.appendChild(e),t.hasAttribute("tabindex")||t.setAttribute("tabindex","-1")}#s(t){let e=t.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/\s+/g,"-").replace(/-+/g,"-").substring(0,50),i=e,n=1;for(;document.getElementById(i);)i=`${e}-${n}`,n++;return i}async#o(t,e){let i=new URL(window.location.href);i.hash=t.id,window.history.pushState(null,"",i),t.scrollIntoView({behavior:"smooth",block:"start"}),t.focus();try{await navigator.clipboard.writeText(i.href);let n=e.innerHTML;e.innerHTML='<icon-wc name="check" size="sm"></icon-wc>',e.classList.add("copied"),setTimeout(()=>{e.innerHTML=n,e.classList.remove("copied")},1500),this.#l("Link copied to clipboard")}catch{}this.dispatchEvent(new CustomEvent("heading-navigate",{bubbles:!0,detail:{id:t.id,url:i.href}}))}#l(t){let e=document.createElement("div");e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),e.className="sr-only",e.textContent=t,this.appendChild(e),setTimeout(()=>e.remove(),1e3)}};customElements.define("heading-links",Ii);var zi=class extends HTMLElement{#t;#e=[];#n=new Map;#a;#i;#r;#s=!1;connectedCallback(){requestAnimationFrame(()=>this.#o())}disconnectedCallback(){this.#d()}#o(){this.#s=this.#l(),this.#s?this.#c():this.#v(),this.#x(),this.#g(),this.#m()}#l(){return this.querySelector("nav, details")!==null}#c(){this.#i=this.querySelector("details");let t=this.querySelectorAll('a[href^="#"]');for(let e of t){let i=e.getAttribute("href").slice(1);if(i){let n=document.getElementById(i);n&&(this.#e.push(n),this.#n.set(i,e),e.classList.contains("link")||e.classList.add("link"),e.addEventListener("click",s=>{s.preventDefault(),this.#b(n)}))}}}#d(){this.#t?.disconnect(),this.#a?.removeEventListener("change",this.#u),window.removeEventListener("resize",this.#h),window.removeEventListener("hashchange",this.#p),clearTimeout(this.#r)}#g(){this.#a=window.matchMedia("(min-width: 1024px)"),this.#u=this.#u.bind(this),this.#h=this.#h.bind(this),this.#a.addEventListener("change",this.#u),window.addEventListener("resize",this.#h)}#u=t=>{t.matches&&this.#i&&(this.#i.open=!0)};#h=()=>{clearTimeout(this.#r),this.#r=setTimeout(()=>this.#f(),150)};#m(){this.#p=this.#p.bind(this),window.addEventListener("hashchange",this.#p),this.#f()}#p=()=>{this.#f()};#f(){let t=window.location.hash.slice(1);t&&this.#n.has(t)&&this.#y(t)}#y(t){for(let i of this.#n.values())i.classList.remove("active"),i.removeAttribute("aria-current");let e=this.#n.get(t);e&&(e.classList.add("active"),e.setAttribute("aria-current","true"))}#v(){let t=this.dataset.levels||"h2,h3",e=this.dataset.scope||"main",i=this.dataset.title||"On this page",n=document.querySelector(e);if(!n)return;let s=t.split(",").map(f=>f.trim()).join(",");if(this.#e=Array.from(n.querySelectorAll(s)).filter(f=>f.id),this.#e.length===0)return;this.#i=document.createElement("details"),this.#i.className="details",this.#i.open=!0;let a=this.#i,o=document.createElement("summary");o.className="summary",o.textContent=i,a.appendChild(o);let c=document.createElement("nav");c.className="nav",c.setAttribute("aria-label",i);let d=document.createElement("ul");d.className="list";let g=t.split(",").map(f=>f.trim().toLowerCase());for(let f of this.#e){let y=f.tagName.toLowerCase(),x=g.indexOf(y),_=x>=0?x:0,M=document.createElement("li");M.className="item",M.dataset.level=_;let C=document.createElement("a");C.href=`#${f.id}`,C.className="link",C.textContent=this.#w(f),C.addEventListener("click",U=>{U.preventDefault(),this.#b(f)}),M.appendChild(C),d.appendChild(M),this.#n.set(f.id,C)}c.appendChild(d),a.appendChild(c),this.appendChild(a)}#w(t){let e=t.cloneNode(!0);return e.querySelectorAll(".heading-anchor").forEach(i=>i.remove()),e.textContent.trim()}#b(t){let e=new URL(window.location.href);e.hash=t.id,window.history.pushState(null,"",e),t.scrollIntoView({behavior:"smooth",block:"start"}),t.focus(),this.dispatchEvent(new CustomEvent("toc-navigate",{bubbles:!0,detail:{id:t.id}}))}#x(){if(this.#e.length===0)return;let t=new Set;this.#t=new IntersectionObserver(e=>{for(let i of e)i.isIntersecting?t.add(i.target.id):t.delete(i.target.id);this.#E(t)},{rootMargin:"-80px 0px -70% 0px",threshold:0});for(let e of this.#e)this.#t.observe(e)}#E(t){for(let e of this.#e)if(t.has(e.id)){this.#y(e.id);return}this.#f()}refresh(){this.#s||(this.innerHTML=""),this.#n.clear(),this.#e=[],this.#t?.disconnect(),this.#o()}};customElements.define("page-toc",zi);var ji=class extends HTMLElement{#t;#e;#n=[];#a=[];#i=[];#r=-1;#s=null;#o=1;#l=0;#c=null;#d=null;#g=null;#u="";#h=null;#m=null;connectedCallback(){this.#t=this.querySelector(":scope > table"),this.#t&&(this.#e=this.#t.querySelector("tbody"),this.#e&&this.#p())}disconnectedCallback(){this.#f()}#p(){this.#a=[...this.#e.querySelectorAll(":scope > tr")],this.#i=[...this.#a],this.#y(),this.#t.hasAttribute("data-filterable")&&this.#A();let t=this.#t.getAttribute("data-paginate");t&&(this.#l=parseInt(t,10),this.#l>0&&this.#R()),this.#I(),this.#z(),this.#S()}#f(){this.#g&&clearTimeout(this.#g),this.#c?.parentElement?.remove(),this.#d?.remove(),this.#n.forEach(({th:t})=>{t.removeEventListener("click",this.#w),t.removeEventListener("keydown",this.#b)}),this.#t?.removeEventListener("click",this.#L),this.#h?.removeEventListener("change",this.#M),this.#e?.removeEventListener("change",this.#$)}#y(){this.#t.querySelectorAll("thead th[data-sort]").forEach((t,e)=>{let i=t.getAttribute("data-sort"),n=this.#v(t);this.#n.push({th:t,sortType:i,columnIndex:n}),t.setAttribute("tabindex","0"),t.setAttribute("role","columnheader"),t.setAttribute("aria-sort","none"),t.dataset.columnIndex=n,t.addEventListener("click",this.#w),t.addEventListener("keydown",this.#b)})}#v(t){return[...t.parentElement.children].indexOf(t)}#w=t=>{let e=t.currentTarget,i=parseInt(e.dataset.columnIndex,10);this.#x(i)};#b=t=>{if(t.key==="Enter"||t.key===" "){t.preventDefault();let e=t.currentTarget,i=parseInt(e.dataset.columnIndex,10);this.#x(i)}};#x(t){let e=this.#n.find(n=>n.columnIndex===t);if(!e)return;let i;this.#r===t?i=this.#s==="asc"?"desc":"asc":i="asc",this.#n.forEach(({th:n})=>{n.removeAttribute("data-state-sorted"),n.setAttribute("aria-sort","none")}),e.th.setAttribute("data-state-sorted",i),e.th.setAttribute("aria-sort",i==="asc"?"ascending":"descending"),this.#r=t,this.#s=i,this.#E(t,i,e.sortType),this.#o=1,this.#S(),this.dispatchEvent(new CustomEvent("table:sort",{detail:{column:t,direction:i,columnName:e.th.textContent.trim()},bubbles:!0}))}#E(t,e,i){let n=e==="asc"?1:-1;this.#i.sort((s,a)=>{let o=s.children[t],c=a.children[t];if(!o||!c)return 0;let d=this.#k(o,i),g=this.#k(c,i),f=0;switch(i){case"number":f=d-g;break;case"date":f=d-g;break;default:f=d.localeCompare(g,void 0,{numeric:!0,sensitivity:"base"});break}return f*n})}#k(t,e){let i=t.getAttribute("data-sort-value")??t.textContent.trim();switch(e){case"number":return parseFloat(i)||0;case"date":return new Date(i).getTime()||0;default:return i.toLowerCase()}}#A(){let t=document.createElement("div");t.setAttribute("data-table-filter","");let e=document.createElement("input");e.type="search",e.setAttribute("data-filter-input",""),e.setAttribute("placeholder","Filter table..."),e.setAttribute("aria-label","Filter table rows"),t.appendChild(e),this.insertBefore(t,this.#t),this.#c=e,e.addEventListener("input",this.#O)}#O=t=>{let e=t.target.value;this.#g&&clearTimeout(this.#g),this.#g=setTimeout(()=>{this.#_(e)},150)};#_(t){if(this.#u=t.toLowerCase().trim(),this.#u===""?this.#i=[...this.#a]:this.#i=this.#a.filter(e=>[...e.children].some(i=>(i.getAttribute("data-filter-value")??i.textContent).toLowerCase().includes(this.#u))),this.#r>=0&&this.#s){let e=this.#n.find(i=>i.columnIndex===this.#r);e&&this.#E(this.#r,this.#s,e.sortType)}this.#o=1,this.#S(),this.dispatchEvent(new CustomEvent("table:filter",{detail:{query:this.#u,count:this.#i.length},bubbles:!0}))}#R(){let t=document.createElement("nav");t.setAttribute("data-pagination",""),t.setAttribute("aria-label","Table pagination"),this.appendChild(t),this.#d=t}#I(){this.#t.addEventListener("click",this.#L)}#L=t=>{let e=t.target.closest('[data-action="toggle-expand"]');if(!e)return;let i=e.closest("tr[data-expandable]");if(!i)return;let n=i.hasAttribute("data-state-expanded"),s=i.nextElementSibling;n?(i.removeAttribute("data-state-expanded"),e.setAttribute("aria-expanded","false"),s?.hasAttribute("data-expand-content")&&(s.hidden=!0,s.setAttribute("aria-hidden","true"))):(i.setAttribute("data-state-expanded",""),e.setAttribute("aria-expanded","true"),s?.hasAttribute("data-expand-content")&&(s.hidden=!1,s.removeAttribute("aria-hidden"))),this.dispatchEvent(new CustomEvent("table:expand",{detail:{row:i,expanded:!n},bubbles:!0}))};#z(){this.#h=this.#t.querySelector('thead [data-action="select-all"]'),this.#h&&this.#h.addEventListener("change",this.#M),this.#e.addEventListener("change",this.#$),this.#m=document.querySelector("[data-selected-count]"),this.#N()}#M=t=>{let e=t.target.checked;this.#e.querySelectorAll("tr[data-selectable]").forEach(i=>{let n=i.querySelector('[data-action="select-row"]');e?(i.setAttribute("data-state-selected",""),n&&(n.checked=!0)):(i.removeAttribute("data-state-selected"),n&&(n.checked=!1))}),t.target.indeterminate=!1,this.#C(),this.#T()};#$=t=>{let e=t.target.closest('[data-action="select-row"]');if(!e)return;let i=e.closest("tr[data-selectable]");i&&(e.checked?i.setAttribute("data-state-selected",""):i.removeAttribute("data-state-selected"),this.#N(),this.#T())};#N(){if(!this.#h){this.#C();return}let t=this.#e.querySelectorAll("tr[data-selectable]"),e=this.#e.querySelectorAll("tr[data-selectable][data-state-selected]"),i=t.length,n=e.length;n===0?(this.#h.checked=!1,this.#h.indeterminate=!1):n===i?(this.#h.checked=!0,this.#h.indeterminate=!1):(this.#h.checked=!1,this.#h.indeterminate=!0),this.#C()}#C(){let t=this.#e.querySelectorAll("tr[data-selectable][data-state-selected]").length;this.#m&&(this.#m.textContent=t)}#T(){let t=[...this.#e.querySelectorAll("tr[data-selectable][data-state-selected]")];this.dispatchEvent(new CustomEvent("table:selection",{detail:{count:t.length,rows:t},bubbles:!0}))}#j(){if(!this.#d||this.#l<=0)return;let t=Math.ceil(this.#i.length/this.#l);if(this.#d.innerHTML="",t<=1)return;let e=document.createElement("button");e.type="button",e.textContent="Previous",e.setAttribute("data-pagination-prev",""),e.disabled=this.#o===1,e.addEventListener("click",()=>this.goToPage(this.#o-1)),this.#d.appendChild(e),this.#B(t).forEach(n=>{if(n==="..."){let s=document.createElement("span");s.textContent="...",s.setAttribute("data-pagination-ellipsis",""),this.#d.appendChild(s)}else{let s=document.createElement("button");s.type="button",s.textContent=n,s.setAttribute("data-pagination-page",""),n===this.#o&&(s.setAttribute("aria-current","page"),s.setAttribute("data-current","")),s.addEventListener("click",()=>this.goToPage(n)),this.#d.appendChild(s)}});let i=document.createElement("button");i.type="button",i.textContent="Next",i.setAttribute("data-pagination-next",""),i.disabled=this.#o===t,i.addEventListener("click",()=>this.goToPage(this.#o+1)),this.#d.appendChild(i)}#B(t){let e=this.#o,i=[];if(t<=7)for(let n=1;n<=t;n++)i.push(n);else{i.push(1),e>3&&i.push("...");let n=Math.max(2,e-1),s=Math.min(t-1,e+1);for(let a=n;a<=s;a++)i.push(a);e<t-2&&i.push("..."),i.push(t)}return i}#S(){this.#a.forEach(e=>{e.setAttribute("data-state-hidden","")});let t;if(this.#l>0){let e=(this.#o-1)*this.#l,i=e+this.#l;t=this.#i.slice(e,i)}else t=this.#i;t.forEach(e=>{e.removeAttribute("data-state-hidden"),this.#e.appendChild(e)}),this.#i.forEach(e=>{e.hasAttribute("data-state-hidden")&&this.#e.appendChild(e)}),this.#a.forEach(e=>{this.#i.includes(e)||this.#e.appendChild(e)}),this.#j()}goToPage(t){let e=Math.ceil(this.#i.length/this.#l),i=Math.max(1,Math.min(t,e));i!==this.#o&&(this.#o=i,this.#S(),this.dispatchEvent(new CustomEvent("table:page",{detail:{page:this.#o},bubbles:!0})))}setFilter(t){this.#c&&(this.#c.value=t),this.#_(t)}refresh(){if(this.#a=[...this.#e.querySelectorAll(":scope > tr")],this.#u?this.#_(this.#u):this.#i=[...this.#a],this.#r>=0&&this.#s){let e=this.#n.find(i=>i.columnIndex===this.#r);e&&this.#E(this.#r,this.#s,e.sortType)}let t=Math.max(1,Math.ceil(this.#i.length/this.#l));this.#o>t&&(this.#o=t),this.#S()}get currentPage(){return this.#o}get totalPages(){return this.#l<=0?1:Math.ceil(this.#i.length/this.#l)}get filteredCount(){return this.#i.length}get totalCount(){return this.#a.length}getSelectedRows(){return this.#e?[...this.#e.querySelectorAll("tr[data-selectable][data-state-selected]")]:[]}};customElements.define("table-wc",ji);var Bi=class Je extends HTMLElement{static#t=150;static#e=8;#n;#a;#i;#r;#s=[];#o=-1;#l=!1;#c=null;#d=null;connectedCallback(){this.#g(),this.#u()}disconnectedCallback(){document.removeEventListener("keydown",this.#m),this.#A()}#g(){this.#n=this.querySelector(":scope > [data-trigger]"),this.#n||(this.#n=this.querySelector(":scope > button")),this.#n||(this.#n=document.createElement("button"),this.#n.setAttribute("data-trigger",""),this.#n.innerHTML=`
        <x-icon name="search" label="Search"></x-icon>
      `,this.prepend(this.#n)),this.#n.setAttribute("aria-haspopup","dialog"),this.#n.setAttribute("aria-expanded","false"),this.#a=document.createElement("div"),this.#a.className="dialog",this.#a.setAttribute("role","dialog"),this.#a.setAttribute("aria-label","Site search"),this.#a.id=`search-dialog-${crypto.randomUUID().slice(0,8)}`,this.#n.setAttribute("aria-controls",this.#a.id),this.#a.innerHTML=`
      <div class="backdrop"></div>
      <div class="panel">
        <div class="input-wrapper">
          <x-icon name="search" class="icon"></x-icon>
          <input
            type="search"
            class="input"
            placeholder="Search documentation..."
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            spellcheck="false"
            aria-label="Search"
            aria-autocomplete="list"
          />
          <kbd class="shortcut">Esc</kbd>
        </div>
        <div class="results" role="listbox" aria-label="Search results"></div>
        <div class="footer">
          <span class="hint">
            <kbd>↑</kbd><kbd>↓</kbd> to navigate
            <kbd>↵</kbd> to select
            <kbd>esc</kbd> to close
          </span>
          <span class="powered">
            Powered by <a href="https://pagefind.app" target="_blank" rel="noopener">Pagefind</a>
          </span>
        </div>
      </div>
    `,this.appendChild(this.#a),this.#i=this.#a.querySelector(".input"),this.#r=this.#a.querySelector(".results")}#u(){this.#n.addEventListener("click",this.#h),document.addEventListener("keydown",this.#m),this.#a.querySelector(".backdrop").addEventListener("click",()=>this.close()),this.#i.addEventListener("input",this.#p),this.#i.addEventListener("keydown",this.#f),this.#r.addEventListener("click",this.#y)}#h=e=>{e.stopPropagation(),this.open()};#m=e=>{if((e.metaKey||e.ctrlKey)&&e.key==="k"){e.preventDefault(),this.#l?this.close():this.open();return}e.key==="Escape"&&this.#l&&(e.preventDefault(),this.close())};#p=()=>{this.#A(),this.#d=setTimeout(()=>{this.#w(this.#i.value)},Je.#t)};#f=e=>{switch(e.key){case"ArrowDown":e.preventDefault(),this.#E(this.#o+1);break;case"ArrowUp":e.preventDefault(),this.#E(this.#o-1);break;case"Enter":e.preventDefault(),this.#o>=0&&this.#s[this.#o]&&this.#k(this.#s[this.#o]);break}};#y=e=>{let i=e.target.closest("[data-result-index]");if(i){let n=parseInt(i.dataset.resultIndex,10);this.#s[n]&&this.#k(this.#s[n])}};async#v(){if(!this.#c)try{let e=new Function('return import("/pagefind/pagefind.js")');this.#c=await e(),await this.#c.options({excerptLength:20})}catch{console.warn("Pagefind not available. Run `npm run search:dev` to build the search index."),this.#c=null}}async#w(e){if(!e.trim()){this.#b([]);return}if(await this.#v(),!this.#c){this.#x();return}try{this.#r.innerHTML='<div class="loading">Searching...</div>';let i=await this.#c.search(e),n=await Promise.all(i.results.slice(0,Je.#e).map(s=>s.data()));this.#s=n,this.#b(n)}catch(i){console.error("Search error:",i),this.#r.innerHTML='<div class="error">Search error. Please try again.</div>'}}#b(e){if(this.#o=-1,e.length===0){this.#i.value.trim()?this.#r.innerHTML='<div class="empty">No results found</div>':this.#r.innerHTML="";return}this.#r.innerHTML=e.map((i,n)=>`
      <a
        href="${i.url}"
        class="result"
        role="option"
        data-result-index="${n}"
        tabindex="-1"
      >
        <span class="result-title">${i.meta?.title||"Untitled"}</span>
        <span class="result-excerpt">${i.excerpt||""}</span>
      </a>
    `).join("")}#x(){this.#r.innerHTML=`
      <div class="error">
        Search index not found.<br>
        Run <code>npx pagefind --site dist</code> after building.
      </div>
    `}#E(e){if(this.#s.length===0)return;e<0&&(e=this.#s.length-1),e>=this.#s.length&&(e=0);let i=this.#r.querySelector("[data-active]");i&&i.removeAttribute("data-active"),this.#o=e;let n=this.#r.querySelector(`[data-result-index="${e}"]`);n&&(n.setAttribute("data-active",""),n.scrollIntoView({block:"nearest"}))}#k(e){e.url&&(this.close(),window.location.href=e.url)}#A(){this.#d&&(clearTimeout(this.#d),this.#d=null)}open(){this.#l||(this.#l=!0,this.setAttribute("data-open",""),this.#n?.setAttribute("aria-expanded","true"),document.body.style.overflow="hidden",requestAnimationFrame(()=>{this.#i?.focus(),this.#i?.select()}),this.#v(),this.dispatchEvent(new CustomEvent("search-wc-open",{bubbles:!0})))}close(){this.#l&&(this.#l=!1,this.removeAttribute("data-open"),this.#n?.setAttribute("aria-expanded","false"),document.body.style.overflow="",this.#A(),this.#i.value="",this.#s=[],this.#o=-1,this.#r.innerHTML="",this.#n?.focus(),this.dispatchEvent(new CustomEvent("search-wc-close",{bubbles:!0})))}get isOpen(){return this.#l}};customElements.define("search-wc",Bi);var Hi=/^[a-zA-Z_$][a-zA-Z0-9_$]*(\.[a-zA-Z_$][a-zA-Z0-9_$]*|\[\d+\])*$/;function wt(t){return!t||typeof t!="string"?!1:Hi.test(t.trim())}function Ae(t,e){if(!wt(e)){console.warn(`[card-list] Unsafe property path rejected: "${e}"`);return}let i=e.replace(/\[(\d+)\]/g,".$1").split("."),n=t;for(let s of i){if(n==null)return;n=n[s]}return n}function Di(t){if(!t||typeof t!="string")return"";let e=document.createElement("template");return e.innerHTML=t,e.content.querySelectorAll("script, iframe, object, embed, form").forEach(i=>i.remove()),e.content.querySelectorAll("*").forEach(i=>{[...i.attributes].forEach(n=>{(n.name.startsWith("on")||n.name==="href"&&n.value.startsWith("javascript:"))&&i.removeAttribute(n.name)})}),e.innerHTML}function Pi(t){return t?t.split(",").map(e=>{let[i,n]=e.split(":").map(s=>s.trim());return{attr:i,path:n}}).filter(({attr:e,path:i})=>e&&i):[]}var qi=class extends HTMLElement{#t=null;#e=[];#n="id";static get observedAttributes(){return["src","data-items","data-key"]}connectedCallback(){if(this.#t=this.querySelector("template"),!this.#t){console.warn("[card-list] No template found");return}this.#n=this.getAttribute("data-key")||"id";let t=this.getAttribute("data-items");if(t){try{this.#e=JSON.parse(t),this.#i()}catch(i){console.error("[card-list] Invalid JSON in data-items:",i)}return}let e=this.getAttribute("src");e&&this.#a(e)}attributeChangedCallback(t,e,i){if(e!==i)if(t==="data-items"&&i)try{this.#e=JSON.parse(i),this.#i()}catch(n){console.error("[card-list] Invalid JSON in data-items:",n)}else t==="src"&&i?this.#a(i):t==="data-key"&&(this.#n=i||"id",this.#i())}async#a(t){try{this.setAttribute("data-loading","");let e=await fetch(t);if(!e.ok)throw new Error(`HTTP ${e.status}`);let i=await e.json();this.#e=Array.isArray(i)?i:i.items||i.data||[],this.#i()}catch(e){console.error("[card-list] Fetch error:",e),this.setAttribute("data-error",e.message)}finally{this.removeAttribute("data-loading")}}#i(){if(!this.#t)return;this.querySelectorAll(":scope > :not(template)").forEach(e=>e.remove());let t=document.createDocumentFragment();for(let e of this.#e){let i=this.#t.content.cloneNode(!0);this.#r(i,e),t.appendChild(i)}this.appendChild(t),this.dispatchEvent(new CustomEvent("card-list-render",{detail:{count:this.#e.length},bubbles:!0}))}#r(t,e){t.querySelectorAll("[data-field]").forEach(i=>{let n=i.getAttribute("data-field"),s=Ae(e,n);i.textContent=s??""}),t.querySelectorAll("[data-field-attr]").forEach(i=>{let n=Pi(i.getAttribute("data-field-attr"));for(let{attr:s,path:a}of n){if(!wt(a))continue;let o=Ae(e,a);o!=null&&i.setAttribute(s,o)}}),t.querySelectorAll("[data-field-html]").forEach(i=>{let n=i.getAttribute("data-field-html"),s=Ae(e,n);i.innerHTML=Di(s)}),t.querySelectorAll("[data-field-if]").forEach(i=>{let n=i.getAttribute("data-field-if");Ae(e,n)||i.remove()}),t.querySelectorAll("[data-field-unless]").forEach(i=>{let n=i.getAttribute("data-field-unless");Ae(e,n)&&i.remove()})}setItems(t){this.#e=Array.isArray(t)?t:[],this.#i()}getItems(){return[...this.#e]}};customElements.define("card-list",qi);function gt(t=document){t.querySelectorAll("[aria-describedby]").forEach(e=>{let i=e.getAttribute("aria-describedby"),n=document.getElementById(i);if(!n?.hasAttribute("popover")||!n.matches('[role="tooltip"]')||e.closest("tooltip-wc")||e.hasAttribute("data-tooltip-init"))return;e.setAttribute("data-tooltip-init","");let s=null,a=null,o=()=>{clearTimeout(a),s=setTimeout(()=>{n.showPopover(),Ge(e,n)},200)},c=()=>{clearTimeout(s),a=setTimeout(()=>{n.hidePopover()},100)},d=()=>{clearTimeout(a),n.showPopover(),Ge(e,n)},g=()=>{clearTimeout(s),n.hidePopover()};e.addEventListener("mouseenter",o),e.addEventListener("mouseleave",c),e.addEventListener("focus",d),e.addEventListener("blur",g),n.addEventListener("mouseenter",()=>clearTimeout(a)),n.addEventListener("mouseleave",c)}),t.querySelectorAll("[popovertarget]").forEach(e=>{let i=e.getAttribute("popovertarget"),n=document.getElementById(i);!n?.hasAttribute("popover")||!n.matches('[role="tooltip"]')||n.hasAttribute("data-tooltip-click-init")||(n.setAttribute("data-tooltip-click-init",""),n.addEventListener("toggle",s=>{s.newState==="open"&&Ge(e,n)}))})}function Ge(t,e){let i=t.getBoundingClientRect(),n=e.dataset.position||"top",s=8,a=e.getBoundingClientRect(),o,c;switch(n){case"bottom":o=i.bottom+s,c=i.left+(i.width-a.width)/2;break;case"left":o=i.top+(i.height-a.height)/2,c=i.left-a.width-s;break;case"right":o=i.top+(i.height-a.height)/2,c=i.right+s;break;default:o=i.top-a.height-s,c=i.left+(i.width-a.width)/2;break}let d=8;c=Math.max(d,Math.min(c,window.innerWidth-a.width-d)),o=Math.max(d,Math.min(o,window.innerHeight-a.height-d)),e.style.top=`${o}px`,e.style.left=`${c}px`}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>gt()):gt();function mt(t){document.querySelectorAll("browser-window").forEach(e=>{e.setAttribute("mode",t)}),document.querySelectorAll("code-block").forEach(e=>{e.setAttribute("theme",t)})}function Ui(){let{effectiveMode:t}=we.getState();mt(t),window.addEventListener("theme-change",e=>{mt(e.detail.effectiveMode)}),new MutationObserver(e=>{let{effectiveMode:i}=we.getState();for(let n of e)for(let s of n.addedNodes)s.nodeType===Node.ELEMENT_NODE&&(s.tagName==="BROWSER-WINDOW"?s.setAttribute("mode",i):s.tagName==="CODE-BLOCK"&&s.setAttribute("theme",i),s.querySelectorAll?.("browser-window").forEach(a=>{a.setAttribute("mode",i)}),s.querySelectorAll?.("code-block").forEach(a=>{a.setAttribute("theme",i)}))}).observe(document.body,{childList:!0,subtree:!0})}var Re={"semantic-card":{validChildren:["header","section","footer"],validSlots:["header","content","footer"],rules:{maxHeader:1,maxFooter:1,order:["header","section","footer"]}}};function Fi(){return document.documentElement.hasAttribute("data-debug")||localStorage.getItem("vanillaBreeze.debug")==="true"}function Zi(t,e,i){let n=[],s=Array.from(t.children),a={header:0,section:0,footer:0},o=[];for(let g of s){let f=g.tagName.toLowerCase(),y=g.getAttribute("slot");if(i.validChildren.includes(f)){a[f]++,o.push(f);continue}if(y&&i.validSlots.includes(y)){let x=y==="content"?"section":y;o.push(x);continue}}i.rules.maxHeader&&a.header>i.rules.maxHeader&&n.push({type:"duplicate",message:`Multiple <header> elements found (max: ${i.rules.maxHeader})`,element:t}),i.rules.maxFooter&&a.footer>i.rules.maxFooter&&n.push({type:"duplicate",message:`Multiple <footer> elements found (max: ${i.rules.maxFooter})`,element:t});let c=i.rules.order,d=-1;for(let g of o){let f=c.indexOf(g);if(f!==-1&&f<d){n.push({type:"order",message:`Invalid child order: <${g}> should appear before elements that follow it in the semantic order (header > section > footer)`,element:t});break}f!==-1&&(d=f)}return n}function Ki(t){for(let e of t)console.warn(`[Vanilla Breeze] Content model warning in <${e.element.tagName.toLowerCase()}>:`,e.message,e.element),e.element.setAttribute("data-debug-invalid",""),e.element.setAttribute("data-debug-message",e.message)}function Gi(t){t.removeAttribute("data-debug-invalid"),t.removeAttribute("data-debug-message")}function We(){for(let[t,e]of Object.entries(Re)){let i=document.querySelectorAll(t);for(let n of i){Gi(n);let s=Zi(n,t,e);s.length>0&&Ki(s)}}}function Wi(){Fi()&&(console.info("[Vanilla Breeze] Debug mode enabled - content model validation active"),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",We):We(),new MutationObserver(t=>{let e=!1;for(let i of t)if(i.type==="childList"){let n=i.target;if(n.tagName&&Re[n.tagName.toLowerCase()]){e=!0;break}for(let s of i.addedNodes)if(s.nodeType===Node.ELEMENT_NODE&&(Re[s.tagName.toLowerCase()]||s.querySelector(Object.keys(Re).join(",")))){e=!0;break}}e&&We()}).observe(document.body,{childList:!0,subtree:!0}))}Wi();we.init();Ui();function Vi(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Ve,pt;function Ji(){if(pt)return Ve;pt=1;function t(r){return r instanceof Map?r.clear=r.delete=r.set=function(){throw new Error("map is read-only")}:r instanceof Set&&(r.add=r.clear=r.delete=function(){throw new Error("set is read-only")}),Object.freeze(r),Object.getOwnPropertyNames(r).forEach(l=>{const b=r[l],A=typeof b;(A==="object"||A==="function")&&!Object.isFrozen(b)&&t(b)}),r}class e{constructor(l){l.data===void 0&&(l.data={}),this.data=l.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}}function i(r){return r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;")}function n(r,...l){const b=Object.create(null);for(const A in r)b[A]=r[A];return l.forEach(function(A){for(const B in A)b[B]=A[B]}),b}const s="</span>",a=r=>!!r.scope,o=(r,{prefix:l})=>{if(r.startsWith("language:"))return r.replace("language:","language-");if(r.includes(".")){const b=r.split(".");return[`${l}${b.shift()}`,...b.map((A,B)=>`${A}${"_".repeat(B+1)}`)].join(" ")}return`${l}${r}`};class c{constructor(l,b){this.buffer="",this.classPrefix=b.classPrefix,l.walk(this)}addText(l){this.buffer+=i(l)}openNode(l){if(!a(l))return;const b=o(l.scope,{prefix:this.classPrefix});this.span(b)}closeNode(l){a(l)&&(this.buffer+=s)}value(){return this.buffer}span(l){this.buffer+=`<span class="${l}">`}}const d=(r={})=>{const l={children:[]};return Object.assign(l,r),l};class g{constructor(){this.rootNode=d(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(l){this.top.children.push(l)}openNode(l){const b=d({scope:l});this.add(b),this.stack.push(b)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(l){return this.constructor._walk(l,this.rootNode)}static _walk(l,b){return typeof b=="string"?l.addText(b):b.children&&(l.openNode(b),b.children.forEach(A=>this._walk(l,A)),l.closeNode(b)),l}static _collapse(l){typeof l!="string"&&l.children&&(l.children.every(b=>typeof b=="string")?l.children=[l.children.join("")]:l.children.forEach(b=>{g._collapse(b)}))}}class f extends g{constructor(l){super(),this.options=l}addText(l){l!==""&&this.add(l)}startScope(l){this.openNode(l)}endScope(){this.closeNode()}__addSublanguage(l,b){const A=l.root;b&&(A.scope=`language:${b}`),this.add(A)}toHTML(){return new c(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}}function y(r){return r?typeof r=="string"?r:r.source:null}function x(r){return C("(?=",r,")")}function _(r){return C("(?:",r,")*")}function M(r){return C("(?:",r,")?")}function C(...r){return r.map(l=>y(l)).join("")}function U(r){const l=r[r.length-1];return typeof l=="object"&&l.constructor===Object?(r.splice(r.length-1,1),l):{}}function D(...r){return"("+(U(r).capture?"":"?:")+r.map(l=>y(l)).join("|")+")"}function P(r){return new RegExp(r.toString()+"|").exec("").length-1}function Z(r,l){const b=r&&r.exec(l);return b&&b.index===0}const K=/\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;function I(r,{joinWith:l}){let b=0;return r.map(A=>{b+=1;const B=b;let H=y(A),p="";for(;H.length>0;){const m=K.exec(H);if(!m){p+=H;break}p+=H.substring(0,m.index),H=H.substring(m.index+m[0].length),m[0][0]==="\\"&&m[1]?p+="\\"+String(Number(m[1])+B):(p+=m[0],m[0]==="("&&b++)}return p}).map(A=>`(${A})`).join(l)}const ae=/\b\B/,X="[a-zA-Z]\\w*",Y="[a-zA-Z_]\\w*",ee="\\b\\d+(\\.\\d+)?",te="(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",ie="\\b(0b[01]+)",G="!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",z=(r={})=>{const l=/^#![ ]*\//;return r.binary&&(r.begin=C(l,/.*\b/,r.binary,/\b.*/)),n({scope:"meta",begin:l,end:/$/,relevance:0,"on:begin":(b,A)=>{b.index!==0&&A.ignoreMatch()}},r)},j={begin:"\\\\[\\s\\S]",relevance:0},ne={scope:"string",begin:"'",end:"'",illegal:"\\n",contains:[j]},Ee={scope:"string",begin:'"',end:'"',illegal:"\\n",contains:[j]},T={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},W=function(r,l,b={}){const A=n({scope:"comment",begin:r,end:l,contains:[]},b);A.contains.push({scope:"doctag",begin:"[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});const B=D("I","a","is","so","us","to","at","if","in","it","on",/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return A.contains.push({begin:C(/[ ]+/,"(",B,/[.]?[:]?([.][ ]|[ ])/,"){3}")}),A},se=W("//","$"),de=W("/\\*","\\*/"),he=W("#","$"),me={scope:"number",begin:ee,relevance:0},Rt={scope:"number",begin:te,relevance:0},It={scope:"number",begin:ie,relevance:0},zt={scope:"regexp",begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[j,{begin:/\[/,end:/\]/,relevance:0,contains:[j]}]},jt={scope:"title",begin:X,relevance:0},Bt={scope:"title",begin:Y,relevance:0},Ht={begin:"\\.\\s*"+Y,relevance:0};var _e=Object.freeze({__proto__:null,APOS_STRING_MODE:ne,BACKSLASH_ESCAPE:j,BINARY_NUMBER_MODE:It,BINARY_NUMBER_RE:ie,COMMENT:W,C_BLOCK_COMMENT_MODE:de,C_LINE_COMMENT_MODE:se,C_NUMBER_MODE:Rt,C_NUMBER_RE:te,END_SAME_AS_BEGIN:function(r){return Object.assign(r,{"on:begin":(l,b)=>{b.data._beginMatch=l[1]},"on:end":(l,b)=>{b.data._beginMatch!==l[1]&&b.ignoreMatch()}})},HASH_COMMENT_MODE:he,IDENT_RE:X,MATCH_NOTHING_RE:ae,METHOD_GUARD:Ht,NUMBER_MODE:me,NUMBER_RE:ee,PHRASAL_WORDS_MODE:T,QUOTE_STRING_MODE:Ee,REGEXP_MODE:zt,RE_STARTERS_RE:G,SHEBANG:z,TITLE_MODE:jt,UNDERSCORE_IDENT_RE:Y,UNDERSCORE_TITLE_MODE:Bt});function Dt(r,l){r.input[r.index-1]==="."&&l.ignoreMatch()}function Pt(r,l){r.className!==void 0&&(r.scope=r.className,delete r.className)}function qt(r,l){l&&r.beginKeywords&&(r.begin="\\b("+r.beginKeywords.split(" ").join("|")+")(?!\\.)(?=\\b|\\s)",r.__beforeBegin=Dt,r.keywords=r.keywords||r.beginKeywords,delete r.beginKeywords,r.relevance===void 0&&(r.relevance=0))}function Ut(r,l){Array.isArray(r.illegal)&&(r.illegal=D(...r.illegal))}function Ft(r,l){if(r.match){if(r.begin||r.end)throw new Error("begin & end are not supported with match");r.begin=r.match,delete r.match}}function Zt(r,l){r.relevance===void 0&&(r.relevance=1)}const Kt=(r,l)=>{if(!r.beforeMatch)return;if(r.starts)throw new Error("beforeMatch cannot be used with starts");const b=Object.assign({},r);Object.keys(r).forEach(A=>{delete r[A]}),r.keywords=b.keywords,r.begin=C(b.beforeMatch,x(b.begin)),r.starts={relevance:0,contains:[Object.assign(b,{endsParent:!0})]},r.relevance=0,delete b.beforeMatch},Gt=["of","and","for","in","not","or","if","then","parent","list","value"],Wt="keyword";function Xe(r,l,b=Wt){const A=Object.create(null);return typeof r=="string"?B(b,r.split(" ")):Array.isArray(r)?B(b,r):Object.keys(r).forEach(function(H){Object.assign(A,Xe(r[H],l,H))}),A;function B(H,p){l&&(p=p.map(m=>m.toLowerCase())),p.forEach(function(m){const E=m.split("|");A[E[0]]=[H,Vt(E[0],E[1])]})}}function Vt(r,l){return l?Number(l):Jt(r)?0:1}function Jt(r){return Gt.includes(r.toLowerCase())}const Qe={},pe=r=>{console.error(r)},Ye=(r,...l)=>{console.log(`WARN: ${r}`,...l)},ye=(r,l)=>{Qe[`${r}/${l}`]||(console.log(`Deprecated as of ${r}. ${l}`),Qe[`${r}/${l}`]=!0)},Ce=new Error;function et(r,l,{key:b}){let A=0;const B=r[b],H={},p={};for(let m=1;m<=l.length;m++)p[m+A]=B[m],H[m+A]=!0,A+=P(l[m-1]);r[b]=p,r[b]._emit=H,r[b]._multi=!0}function Xt(r){if(Array.isArray(r.begin)){if(r.skip||r.excludeBegin||r.returnBegin)throw pe("skip, excludeBegin, returnBegin not compatible with beginScope: {}"),Ce;if(typeof r.beginScope!="object"||r.beginScope===null)throw pe("beginScope must be object"),Ce;et(r,r.begin,{key:"beginScope"}),r.begin=I(r.begin,{joinWith:""})}}function Qt(r){if(Array.isArray(r.end)){if(r.skip||r.excludeEnd||r.returnEnd)throw pe("skip, excludeEnd, returnEnd not compatible with endScope: {}"),Ce;if(typeof r.endScope!="object"||r.endScope===null)throw pe("endScope must be object"),Ce;et(r,r.end,{key:"endScope"}),r.end=I(r.end,{joinWith:""})}}function Yt(r){r.scope&&typeof r.scope=="object"&&r.scope!==null&&(r.beginScope=r.scope,delete r.scope)}function ei(r){Yt(r),typeof r.beginScope=="string"&&(r.beginScope={_wrap:r.beginScope}),typeof r.endScope=="string"&&(r.endScope={_wrap:r.endScope}),Xt(r),Qt(r)}function ti(r){function l(p,m){return new RegExp(y(p),"m"+(r.case_insensitive?"i":"")+(r.unicodeRegex?"u":"")+(m?"g":""))}class b{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(m,E){E.position=this.position++,this.matchIndexes[this.matchAt]=E,this.regexes.push([E,m]),this.matchAt+=P(m)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);const m=this.regexes.map(E=>E[1]);this.matcherRe=l(I(m,{joinWith:"|"}),!0),this.lastIndex=0}exec(m){this.matcherRe.lastIndex=this.lastIndex;const E=this.matcherRe.exec(m);if(!E)return null;const V=E.findIndex((ke,He)=>He>0&&ke!==void 0),q=this.matchIndexes[V];return E.splice(0,V),Object.assign(E,q)}}class A{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(m){if(this.multiRegexes[m])return this.multiRegexes[m];const E=new b;return this.rules.slice(m).forEach(([V,q])=>E.addRule(V,q)),E.compile(),this.multiRegexes[m]=E,E}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(m,E){this.rules.push([m,E]),E.type==="begin"&&this.count++}exec(m){const E=this.getMatcher(this.regexIndex);E.lastIndex=this.lastIndex;let V=E.exec(m);if(this.resumingScanAtSamePosition()&&!(V&&V.index===this.lastIndex)){const q=this.getMatcher(0);q.lastIndex=this.lastIndex+1,V=q.exec(m)}return V&&(this.regexIndex+=V.position+1,this.regexIndex===this.count&&this.considerAll()),V}}function B(p){const m=new A;return p.contains.forEach(E=>m.addRule(E.begin,{rule:E,type:"begin"})),p.terminatorEnd&&m.addRule(p.terminatorEnd,{type:"end"}),p.illegal&&m.addRule(p.illegal,{type:"illegal"}),m}function H(p,m){const E=p;if(p.isCompiled)return E;[Pt,Ft,ei,Kt].forEach(q=>q(p,m)),r.compilerExtensions.forEach(q=>q(p,m)),p.__beforeBegin=null,[qt,Ut,Zt].forEach(q=>q(p,m)),p.isCompiled=!0;let V=null;return typeof p.keywords=="object"&&p.keywords.$pattern&&(p.keywords=Object.assign({},p.keywords),V=p.keywords.$pattern,delete p.keywords.$pattern),V=V||/\w+/,p.keywords&&(p.keywords=Xe(p.keywords,r.case_insensitive)),E.keywordPatternRe=l(V,!0),m&&(p.begin||(p.begin=/\B|\b/),E.beginRe=l(E.begin),!p.end&&!p.endsWithParent&&(p.end=/\B|\b/),p.end&&(E.endRe=l(E.end)),E.terminatorEnd=y(E.end)||"",p.endsWithParent&&m.terminatorEnd&&(E.terminatorEnd+=(p.end?"|":"")+m.terminatorEnd)),p.illegal&&(E.illegalRe=l(p.illegal)),p.contains||(p.contains=[]),p.contains=[].concat(...p.contains.map(function(q){return ii(q==="self"?p:q)})),p.contains.forEach(function(q){H(q,E)}),p.starts&&H(p.starts,m),E.matcher=B(E),E}if(r.compilerExtensions||(r.compilerExtensions=[]),r.contains&&r.contains.includes("self"))throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return r.classNameAliases=n(r.classNameAliases||{}),H(r)}function tt(r){return r?r.endsWithParent||tt(r.starts):!1}function ii(r){return r.variants&&!r.cachedVariants&&(r.cachedVariants=r.variants.map(function(l){return n(r,{variants:null},l)})),r.cachedVariants?r.cachedVariants:tt(r)?n(r,{starts:r.starts?n(r.starts):null}):Object.isFrozen(r)?n(r):r}var ni="11.11.1";class si extends Error{constructor(l,b){super(l),this.name="HTMLInjectionError",this.html=b}}const Be=i,it=n,nt=Symbol("nomatch"),ri=7,st=function(r){const l=Object.create(null),b=Object.create(null),A=[];let B=!0;const H="Could not find the language '{}', did you forget to load/include a language module?",p={disableAutodetect:!0,name:"Plain text",contains:[]};let m={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:"hljs-",cssSelector:"pre code",languages:null,__emitter:f};function E(h){return m.noHighlightRe.test(h)}function V(h){let w=h.className+" ";w+=h.parentNode?h.parentNode.className:"";const L=m.languageDetectRe.exec(w);if(L){const O=be(L[1]);return O||(Ye(H.replace("{}",L[1])),Ye("Falling back to no-highlight mode for this block.",h)),O?L[1]:"no-highlight"}return w.split(/\s+/).find(O=>E(O)||be(O))}function q(h,w,L){let O="",F="";typeof w=="object"?(O=h,L=w.ignoreIllegals,F=w.language):(ye("10.7.0","highlight(lang, code, ...args) has been deprecated."),ye("10.7.0",`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),F=h,O=w),L===void 0&&(L=!0);const oe={code:O,language:F};Me("before:highlight",oe);const ge=oe.result?oe.result:ke(oe.language,oe.code,L);return ge.code=oe.code,Me("after:highlight",ge),ge}function ke(h,w,L,O){const F=Object.create(null);function oe(u,v){return u.keywords[v]}function ge(){if(!k.keywords){J.addText(R);return}let u=0;k.keywordPatternRe.lastIndex=0;let v=k.keywordPatternRe.exec(R),S="";for(;v;){S+=R.substring(u,v.index);const $=ce.case_insensitive?v[0].toLowerCase():v[0],Q=oe(k,$);if(Q){const[ue,Ei]=Q;if(J.addText(S),S="",F[$]=(F[$]||0)+1,F[$]<=ri&&(Te+=Ei),ue.startsWith("_"))S+=v[0];else{const ki=ce.classNameAliases[ue]||ue;le(v[0],ki)}}else S+=v[0];u=k.keywordPatternRe.lastIndex,v=k.keywordPatternRe.exec(R)}S+=R.substring(u),J.addText(S)}function $e(){if(R==="")return;let u=null;if(typeof k.subLanguage=="string"){if(!l[k.subLanguage]){J.addText(R);return}u=ke(k.subLanguage,R,!0,ut[k.subLanguage]),ut[k.subLanguage]=u._top}else u=De(R,k.subLanguage.length?k.subLanguage:null);k.relevance>0&&(Te+=u.relevance),J.__addSublanguage(u._emitter,u.language)}function re(){k.subLanguage!=null?$e():ge(),R=""}function le(u,v){u!==""&&(J.startScope(v),J.addText(u),J.endScope())}function lt(u,v){let S=1;const $=v.length-1;for(;S<=$;){if(!u._emit[S]){S++;continue}const Q=ce.classNameAliases[u[S]]||u[S],ue=v[S];Q?le(ue,Q):(R=ue,ge(),R=""),S++}}function ct(u,v){return u.scope&&typeof u.scope=="string"&&J.openNode(ce.classNameAliases[u.scope]||u.scope),u.beginScope&&(u.beginScope._wrap?(le(R,ce.classNameAliases[u.beginScope._wrap]||u.beginScope._wrap),R=""):u.beginScope._multi&&(lt(u.beginScope,v),R="")),k=Object.create(u,{parent:{value:k}}),k}function dt(u,v,S){let $=Z(u.endRe,S);if($){if(u["on:end"]){const Q=new e(u);u["on:end"](v,Q),Q.isMatchIgnored&&($=!1)}if($){for(;u.endsParent&&u.parent;)u=u.parent;return u}}if(u.endsWithParent)return dt(u.parent,v,S)}function fi(u){return k.matcher.regexIndex===0?(R+=u[0],1):(Fe=!0,0)}function vi(u){const v=u[0],S=u.rule,$=new e(S),Q=[S.__beforeBegin,S["on:begin"]];for(const ue of Q)if(ue&&(ue(u,$),$.isMatchIgnored))return fi(v);return S.skip?R+=v:(S.excludeBegin&&(R+=v),re(),!S.returnBegin&&!S.excludeBegin&&(R=v)),ct(S,u),S.returnBegin?0:v.length}function wi(u){const v=u[0],S=w.substring(u.index),$=dt(k,u,S);if(!$)return nt;const Q=k;k.endScope&&k.endScope._wrap?(re(),le(v,k.endScope._wrap)):k.endScope&&k.endScope._multi?(re(),lt(k.endScope,u)):Q.skip?R+=v:(Q.returnEnd||Q.excludeEnd||(R+=v),re(),Q.excludeEnd&&(R=v));do k.scope&&J.closeNode(),!k.skip&&!k.subLanguage&&(Te+=k.relevance),k=k.parent;while(k!==$.parent);return $.starts&&ct($.starts,u),Q.returnEnd?0:v.length}function yi(){const u=[];for(let v=k;v!==ce;v=v.parent)v.scope&&u.unshift(v.scope);u.forEach(v=>J.openNode(v))}let Ne={};function ht(u,v){const S=v&&v[0];if(R+=u,S==null)return re(),0;if(Ne.type==="begin"&&v.type==="end"&&Ne.index===v.index&&S===""){if(R+=w.slice(v.index,v.index+1),!B){const $=new Error(`0 width match regex (${h})`);throw $.languageName=h,$.badRule=Ne.rule,$}return 1}if(Ne=v,v.type==="begin")return vi(v);if(v.type==="illegal"&&!L){const $=new Error('Illegal lexeme "'+S+'" for mode "'+(k.scope||"<unnamed>")+'"');throw $.mode=k,$}else if(v.type==="end"){const $=wi(v);if($!==nt)return $}if(v.type==="illegal"&&S==="")return R+=`
`,1;if(Ue>1e5&&Ue>v.index*3)throw new Error("potential infinite loop, way more iterations than matches");return R+=S,S.length}const ce=be(h);if(!ce)throw pe(H.replace("{}",h)),new Error('Unknown language: "'+h+'"');const xi=ti(ce);let qe="",k=O||xi;const ut={},J=new m.__emitter(m);yi();let R="",Te=0,fe=0,Ue=0,Fe=!1;try{if(ce.__emitTokens)ce.__emitTokens(w,J);else{for(k.matcher.considerAll();;){Ue++,Fe?Fe=!1:k.matcher.considerAll(),k.matcher.lastIndex=fe;const u=k.matcher.exec(w);if(!u)break;const v=w.substring(fe,u.index),S=ht(v,u);fe=u.index+S}ht(w.substring(fe))}return J.finalize(),qe=J.toHTML(),{language:h,value:qe,relevance:Te,illegal:!1,_emitter:J,_top:k}}catch(u){if(u.message&&u.message.includes("Illegal"))return{language:h,value:Be(w),illegal:!0,relevance:0,_illegalBy:{message:u.message,index:fe,context:w.slice(fe-100,fe+100),mode:u.mode,resultSoFar:qe},_emitter:J};if(B)return{language:h,value:Be(w),illegal:!1,relevance:0,errorRaised:u,_emitter:J,_top:k};throw u}}function He(h){const w={value:Be(h),illegal:!1,relevance:0,_top:p,_emitter:new m.__emitter(m)};return w._emitter.addText(h),w}function De(h,w){w=w||m.languages||Object.keys(l);const L=He(h),O=w.filter(be).filter(ot).map(re=>ke(re,h,!1));O.unshift(L);const F=O.sort((re,le)=>{if(re.relevance!==le.relevance)return le.relevance-re.relevance;if(re.language&&le.language){if(be(re.language).supersetOf===le.language)return 1;if(be(le.language).supersetOf===re.language)return-1}return 0}),[oe,ge]=F,$e=oe;return $e.secondBest=ge,$e}function ai(h,w,L){const O=w&&b[w]||L;h.classList.add("hljs"),h.classList.add(`language-${O}`)}function Pe(h){let w=null;const L=V(h);if(E(L))return;if(Me("before:highlightElement",{el:h,language:L}),h.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",h);return}if(h.children.length>0&&(m.ignoreUnescapedHTML||(console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."),console.warn("https://github.com/highlightjs/highlight.js/wiki/security"),console.warn("The element with unescaped HTML:"),console.warn(h)),m.throwUnescapedHTML))throw new si("One of your code blocks includes unescaped HTML.",h.innerHTML);w=h;const O=w.textContent,F=L?q(O,{language:L,ignoreIllegals:!0}):De(O);h.innerHTML=F.value,h.dataset.highlighted="yes",ai(h,L,F.language),h.result={language:F.language,re:F.relevance,relevance:F.relevance},F.secondBest&&(h.secondBest={language:F.secondBest.language,relevance:F.secondBest.relevance}),Me("after:highlightElement",{el:h,result:F,text:O})}function oi(h){m=it(m,h)}const li=()=>{Le(),ye("10.6.0","initHighlighting() deprecated.  Use highlightAll() now.")};function ci(){Le(),ye("10.6.0","initHighlightingOnLoad() deprecated.  Use highlightAll() now.")}let rt=!1;function Le(){function h(){Le()}if(document.readyState==="loading"){rt||window.addEventListener("DOMContentLoaded",h,!1),rt=!0;return}document.querySelectorAll(m.cssSelector).forEach(Pe)}function di(h,w){let L=null;try{L=w(r)}catch(O){if(pe("Language definition for '{}' could not be registered.".replace("{}",h)),B)pe(O);else throw O;L=p}L.name||(L.name=h),l[h]=L,L.rawDefinition=w.bind(null,r),L.aliases&&at(L.aliases,{languageName:h})}function hi(h){delete l[h];for(const w of Object.keys(b))b[w]===h&&delete b[w]}function ui(){return Object.keys(l)}function be(h){return h=(h||"").toLowerCase(),l[h]||l[b[h]]}function at(h,{languageName:w}){typeof h=="string"&&(h=[h]),h.forEach(L=>{b[L.toLowerCase()]=w})}function ot(h){const w=be(h);return w&&!w.disableAutodetect}function bi(h){h["before:highlightBlock"]&&!h["before:highlightElement"]&&(h["before:highlightElement"]=w=>{h["before:highlightBlock"](Object.assign({block:w.el},w))}),h["after:highlightBlock"]&&!h["after:highlightElement"]&&(h["after:highlightElement"]=w=>{h["after:highlightBlock"](Object.assign({block:w.el},w))})}function gi(h){bi(h),A.push(h)}function mi(h){const w=A.indexOf(h);w!==-1&&A.splice(w,1)}function Me(h,w){const L=h;A.forEach(function(O){O[L]&&O[L](w)})}function pi(h){return ye("10.7.0","highlightBlock will be removed entirely in v12.0"),ye("10.7.0","Please use highlightElement now."),Pe(h)}Object.assign(r,{highlight:q,highlightAuto:De,highlightAll:Le,highlightElement:Pe,highlightBlock:pi,configure:oi,initHighlighting:li,initHighlightingOnLoad:ci,registerLanguage:di,unregisterLanguage:hi,listLanguages:ui,getLanguage:be,registerAliases:at,autoDetection:ot,inherit:it,addPlugin:gi,removePlugin:mi}),r.debugMode=function(){B=!1},r.safeMode=function(){B=!0},r.versionString=ni,r.regex={concat:C,lookahead:x,either:D,optional:M,anyNumberOfTimes:_};for(const h in _e)typeof _e[h]=="object"&&t(_e[h]);return Object.assign(r,_e),r},xe=st({});return xe.newInstance=()=>st({}),Ve=xe,xe.HighlightJS=xe,xe.default=xe,Ve}var Xi=Ji();const N=Vi(Xi),ft="[A-Za-z$_][0-9A-Za-z$_]*",Qi=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends","using"],Yi=["true","false","null","undefined","NaN","Infinity"],yt=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],xt=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],Et=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],en=["arguments","this","super","console","window","document","localStorage","sessionStorage","module","global"],tn=[].concat(Et,yt,xt);function kt(t){const e=t.regex,i=(T,{after:W})=>{const se="</"+T[0].slice(1);return T.input.indexOf(se,W)!==-1},n=ft,s={begin:"<>",end:"</>"},a=/<[A-Za-z0-9\\._:-]+\s*\/>/,o={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(T,W)=>{const se=T[0].length+T.index,de=T.input[se];if(de==="<"||de===","){W.ignoreMatch();return}de===">"&&(i(T,{after:se})||W.ignoreMatch());let he;const me=T.input.substring(se);if(he=me.match(/^\s*=/)){W.ignoreMatch();return}if((he=me.match(/^\s+extends\s+/))&&he.index===0){W.ignoreMatch();return}}},c={$pattern:ft,keyword:Qi,literal:Yi,built_in:tn,"variable.language":en},d="[0-9](_?[0-9])*",g=`\\.(${d})`,f="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",y={className:"number",variants:[{begin:`(\\b(${f})((${g})|\\.)?|(${g}))[eE][+-]?(${d})\\b`},{begin:`\\b(${f})\\b((${g})\\b|\\.)?|(${g})\\b`},{begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{begin:"\\b0[0-7]+n?\\b"}],relevance:0},x={className:"subst",begin:"\\$\\{",end:"\\}",keywords:c,contains:[]},_={begin:".?html`",end:"",starts:{end:"`",returnEnd:!1,contains:[t.BACKSLASH_ESCAPE,x],subLanguage:"xml"}},M={begin:".?css`",end:"",starts:{end:"`",returnEnd:!1,contains:[t.BACKSLASH_ESCAPE,x],subLanguage:"css"}},C={begin:".?gql`",end:"",starts:{end:"`",returnEnd:!1,contains:[t.BACKSLASH_ESCAPE,x],subLanguage:"graphql"}},U={className:"string",begin:"`",end:"`",contains:[t.BACKSLASH_ESCAPE,x]},D={className:"comment",variants:[t.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,excludeBegin:!0,relevance:0},{className:"variable",begin:n+"(?=\\s*(-)|$)",endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),t.C_BLOCK_COMMENT_MODE,t.C_LINE_COMMENT_MODE]},P=[t.APOS_STRING_MODE,t.QUOTE_STRING_MODE,_,M,C,U,{match:/\$\d+/},y];x.contains=P.concat({begin:/\{/,end:/\}/,keywords:c,contains:["self"].concat(P)});const Z=[].concat(D,x.contains),K=Z.concat([{begin:/(\s*)\(/,end:/\)/,keywords:c,contains:["self"].concat(Z)}]),I={className:"params",begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:c,contains:K},ae={variants:[{match:[/class/,/\s+/,n,/\s+/,/extends/,/\s+/,e.concat(n,"(",e.concat(/\./,n),")*")],scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{match:[/class/,/\s+/,n],scope:{1:"keyword",3:"title.class"}}]},X={relevance:0,match:e.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:"title.class",keywords:{_:[...yt,...xt]}},Y={label:"use_strict",className:"meta",relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},ee={variants:[{match:[/function/,/\s+/,n,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:"keyword",3:"title.function"},label:"func.def",contains:[I],illegal:/%/},te={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:"variable.constant"};function ie(T){return e.concat("(?!",T.join("|"),")")}const G={match:e.concat(/\b/,ie([...Et,"super","import"].map(T=>`${T}\\s*\\(`)),n,e.lookahead(/\s*\(/)),className:"title.function",relevance:0},z={begin:e.concat(/\./,e.lookahead(e.concat(n,/(?![0-9A-Za-z$_(])/))),end:n,excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},j={match:[/get|set/,/\s+/,n,/(?=\()/],className:{1:"keyword",3:"title.function"},contains:[{begin:/\(\)/},I]},ne="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+t.UNDERSCORE_IDENT_RE+")\\s*=>",Ee={match:[/const|var|let/,/\s+/,n,/\s*/,/=\s*/,/(async\s*)?/,e.lookahead(ne)],keywords:"async",className:{1:"keyword",3:"title.function"},contains:[I]};return{name:"JavaScript",aliases:["js","jsx","mjs","cjs"],keywords:c,exports:{PARAMS_CONTAINS:K,CLASS_REFERENCE:X},illegal:/#(?![$_A-z])/,contains:[t.SHEBANG({label:"shebang",binary:"node",relevance:5}),Y,t.APOS_STRING_MODE,t.QUOTE_STRING_MODE,_,M,C,U,D,{match:/\$\d+/},y,X,{scope:"attr",match:n+e.lookahead(":"),relevance:0},Ee,{begin:"("+t.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",keywords:"return throw case",relevance:0,contains:[D,t.REGEXP_MODE,{className:"function",begin:ne,returnBegin:!0,end:"\\s*=>",contains:[{className:"params",variants:[{begin:t.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:c,contains:K}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:s.begin,end:s.end},{match:a},{begin:o.begin,"on:begin":o.isTrulyOpeningTag,end:o.end}],subLanguage:"xml",contains:[{begin:o.begin,end:o.end,skip:!0,contains:["self"]}]}]},ee,{beginKeywords:"while if switch catch for"},{begin:"\\b(?!function)"+t.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",returnBegin:!0,label:"func.def",contains:[I,t.inherit(t.TITLE_MODE,{begin:n,className:"title.function"})]},{match:/\.\.\./,relevance:0},z,{match:"\\$"+n,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},contains:[I]},G,te,ae,j,{match:/\$[(.]/}]}}const nn=t=>({IMPORTANT:{scope:"meta",begin:"!important"},BLOCK_COMMENT:t.C_BLOCK_COMMENT_MODE,HEXCOLOR:{scope:"number",begin:/#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/},FUNCTION_DISPATCH:{className:"built_in",begin:/[\w-]+(?=\()/},ATTRIBUTE_SELECTOR_MODE:{scope:"selector-attr",begin:/\[/,end:/\]/,illegal:"$",contains:[t.APOS_STRING_MODE,t.QUOTE_STRING_MODE]},CSS_NUMBER_MODE:{scope:"number",begin:t.NUMBER_RE+"(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",relevance:0},CSS_VARIABLE:{className:"attr",begin:/--[A-Za-z_][A-Za-z0-9_-]*/}}),sn=["a","abbr","address","article","aside","audio","b","blockquote","body","button","canvas","caption","cite","code","dd","del","details","dfn","div","dl","dt","em","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","html","i","iframe","img","input","ins","kbd","label","legend","li","main","mark","menu","nav","object","ol","optgroup","option","p","picture","q","quote","samp","section","select","source","span","strong","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","ul","var","video"],rn=["defs","g","marker","mask","pattern","svg","switch","symbol","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feFlood","feGaussianBlur","feImage","feMerge","feMorphology","feOffset","feSpecularLighting","feTile","feTurbulence","linearGradient","radialGradient","stop","circle","ellipse","image","line","path","polygon","polyline","rect","text","use","textPath","tspan","foreignObject","clipPath"],an=[...sn,...rn],on=["any-hover","any-pointer","aspect-ratio","color","color-gamut","color-index","device-aspect-ratio","device-height","device-width","display-mode","forced-colors","grid","height","hover","inverted-colors","monochrome","orientation","overflow-block","overflow-inline","pointer","prefers-color-scheme","prefers-contrast","prefers-reduced-motion","prefers-reduced-transparency","resolution","scan","scripting","update","width","min-width","max-width","min-height","max-height"].sort().reverse(),ln=["active","any-link","blank","checked","current","default","defined","dir","disabled","drop","empty","enabled","first","first-child","first-of-type","fullscreen","future","focus","focus-visible","focus-within","has","host","host-context","hover","indeterminate","in-range","invalid","is","lang","last-child","last-of-type","left","link","local-link","not","nth-child","nth-col","nth-last-child","nth-last-col","nth-last-of-type","nth-of-type","only-child","only-of-type","optional","out-of-range","past","placeholder-shown","read-only","read-write","required","right","root","scope","target","target-within","user-invalid","valid","visited","where"].sort().reverse(),cn=["after","backdrop","before","cue","cue-region","first-letter","first-line","grammar-error","marker","part","placeholder","selection","slotted","spelling-error"].sort().reverse(),dn=["accent-color","align-content","align-items","align-self","alignment-baseline","all","anchor-name","animation","animation-composition","animation-delay","animation-direction","animation-duration","animation-fill-mode","animation-iteration-count","animation-name","animation-play-state","animation-range","animation-range-end","animation-range-start","animation-timeline","animation-timing-function","appearance","aspect-ratio","backdrop-filter","backface-visibility","background","background-attachment","background-blend-mode","background-clip","background-color","background-image","background-origin","background-position","background-position-x","background-position-y","background-repeat","background-size","baseline-shift","block-size","border","border-block","border-block-color","border-block-end","border-block-end-color","border-block-end-style","border-block-end-width","border-block-start","border-block-start-color","border-block-start-style","border-block-start-width","border-block-style","border-block-width","border-bottom","border-bottom-color","border-bottom-left-radius","border-bottom-right-radius","border-bottom-style","border-bottom-width","border-collapse","border-color","border-end-end-radius","border-end-start-radius","border-image","border-image-outset","border-image-repeat","border-image-slice","border-image-source","border-image-width","border-inline","border-inline-color","border-inline-end","border-inline-end-color","border-inline-end-style","border-inline-end-width","border-inline-start","border-inline-start-color","border-inline-start-style","border-inline-start-width","border-inline-style","border-inline-width","border-left","border-left-color","border-left-style","border-left-width","border-radius","border-right","border-right-color","border-right-style","border-right-width","border-spacing","border-start-end-radius","border-start-start-radius","border-style","border-top","border-top-color","border-top-left-radius","border-top-right-radius","border-top-style","border-top-width","border-width","bottom","box-align","box-decoration-break","box-direction","box-flex","box-flex-group","box-lines","box-ordinal-group","box-orient","box-pack","box-shadow","box-sizing","break-after","break-before","break-inside","caption-side","caret-color","clear","clip","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","color-scheme","column-count","column-fill","column-gap","column-rule","column-rule-color","column-rule-style","column-rule-width","column-span","column-width","columns","contain","contain-intrinsic-block-size","contain-intrinsic-height","contain-intrinsic-inline-size","contain-intrinsic-size","contain-intrinsic-width","container","container-name","container-type","content","content-visibility","counter-increment","counter-reset","counter-set","cue","cue-after","cue-before","cursor","cx","cy","direction","display","dominant-baseline","empty-cells","enable-background","field-sizing","fill","fill-opacity","fill-rule","filter","flex","flex-basis","flex-direction","flex-flow","flex-grow","flex-shrink","flex-wrap","float","flood-color","flood-opacity","flow","font","font-display","font-family","font-feature-settings","font-kerning","font-language-override","font-optical-sizing","font-palette","font-size","font-size-adjust","font-smooth","font-smoothing","font-stretch","font-style","font-synthesis","font-synthesis-position","font-synthesis-small-caps","font-synthesis-style","font-synthesis-weight","font-variant","font-variant-alternates","font-variant-caps","font-variant-east-asian","font-variant-emoji","font-variant-ligatures","font-variant-numeric","font-variant-position","font-variation-settings","font-weight","forced-color-adjust","gap","glyph-orientation-horizontal","glyph-orientation-vertical","grid","grid-area","grid-auto-columns","grid-auto-flow","grid-auto-rows","grid-column","grid-column-end","grid-column-start","grid-gap","grid-row","grid-row-end","grid-row-start","grid-template","grid-template-areas","grid-template-columns","grid-template-rows","hanging-punctuation","height","hyphenate-character","hyphenate-limit-chars","hyphens","icon","image-orientation","image-rendering","image-resolution","ime-mode","initial-letter","initial-letter-align","inline-size","inset","inset-area","inset-block","inset-block-end","inset-block-start","inset-inline","inset-inline-end","inset-inline-start","isolation","justify-content","justify-items","justify-self","kerning","left","letter-spacing","lighting-color","line-break","line-height","line-height-step","list-style","list-style-image","list-style-position","list-style-type","margin","margin-block","margin-block-end","margin-block-start","margin-bottom","margin-inline","margin-inline-end","margin-inline-start","margin-left","margin-right","margin-top","margin-trim","marker","marker-end","marker-mid","marker-start","marks","mask","mask-border","mask-border-mode","mask-border-outset","mask-border-repeat","mask-border-slice","mask-border-source","mask-border-width","mask-clip","mask-composite","mask-image","mask-mode","mask-origin","mask-position","mask-repeat","mask-size","mask-type","masonry-auto-flow","math-depth","math-shift","math-style","max-block-size","max-height","max-inline-size","max-width","min-block-size","min-height","min-inline-size","min-width","mix-blend-mode","nav-down","nav-index","nav-left","nav-right","nav-up","none","normal","object-fit","object-position","offset","offset-anchor","offset-distance","offset-path","offset-position","offset-rotate","opacity","order","orphans","outline","outline-color","outline-offset","outline-style","outline-width","overflow","overflow-anchor","overflow-block","overflow-clip-margin","overflow-inline","overflow-wrap","overflow-x","overflow-y","overlay","overscroll-behavior","overscroll-behavior-block","overscroll-behavior-inline","overscroll-behavior-x","overscroll-behavior-y","padding","padding-block","padding-block-end","padding-block-start","padding-bottom","padding-inline","padding-inline-end","padding-inline-start","padding-left","padding-right","padding-top","page","page-break-after","page-break-before","page-break-inside","paint-order","pause","pause-after","pause-before","perspective","perspective-origin","place-content","place-items","place-self","pointer-events","position","position-anchor","position-visibility","print-color-adjust","quotes","r","resize","rest","rest-after","rest-before","right","rotate","row-gap","ruby-align","ruby-position","scale","scroll-behavior","scroll-margin","scroll-margin-block","scroll-margin-block-end","scroll-margin-block-start","scroll-margin-bottom","scroll-margin-inline","scroll-margin-inline-end","scroll-margin-inline-start","scroll-margin-left","scroll-margin-right","scroll-margin-top","scroll-padding","scroll-padding-block","scroll-padding-block-end","scroll-padding-block-start","scroll-padding-bottom","scroll-padding-inline","scroll-padding-inline-end","scroll-padding-inline-start","scroll-padding-left","scroll-padding-right","scroll-padding-top","scroll-snap-align","scroll-snap-stop","scroll-snap-type","scroll-timeline","scroll-timeline-axis","scroll-timeline-name","scrollbar-color","scrollbar-gutter","scrollbar-width","shape-image-threshold","shape-margin","shape-outside","shape-rendering","speak","speak-as","src","stop-color","stop-opacity","stroke","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke-width","tab-size","table-layout","text-align","text-align-all","text-align-last","text-anchor","text-combine-upright","text-decoration","text-decoration-color","text-decoration-line","text-decoration-skip","text-decoration-skip-ink","text-decoration-style","text-decoration-thickness","text-emphasis","text-emphasis-color","text-emphasis-position","text-emphasis-style","text-indent","text-justify","text-orientation","text-overflow","text-rendering","text-shadow","text-size-adjust","text-transform","text-underline-offset","text-underline-position","text-wrap","text-wrap-mode","text-wrap-style","timeline-scope","top","touch-action","transform","transform-box","transform-origin","transform-style","transition","transition-behavior","transition-delay","transition-duration","transition-property","transition-timing-function","translate","unicode-bidi","user-modify","user-select","vector-effect","vertical-align","view-timeline","view-timeline-axis","view-timeline-inset","view-timeline-name","view-transition-name","visibility","voice-balance","voice-duration","voice-family","voice-pitch","voice-range","voice-rate","voice-stress","voice-volume","white-space","white-space-collapse","widows","width","will-change","word-break","word-spacing","word-wrap","writing-mode","x","y","z-index","zoom"].sort().reverse();function hn(t){const e=t.regex,i=nn(t),n={begin:/-(webkit|moz|ms|o)-(?=[a-z])/},s="and or not only",a=/@-?\w[\w]*(-\w+)*/,o="[a-zA-Z-][a-zA-Z0-9_-]*",c=[t.APOS_STRING_MODE,t.QUOTE_STRING_MODE];return{name:"CSS",case_insensitive:!0,illegal:/[=|'\$]/,keywords:{keyframePosition:"from to"},classNameAliases:{keyframePosition:"selector-tag"},contains:[i.BLOCK_COMMENT,n,i.CSS_NUMBER_MODE,{className:"selector-id",begin:/#[A-Za-z0-9_-]+/,relevance:0},{className:"selector-class",begin:"\\."+o,relevance:0},i.ATTRIBUTE_SELECTOR_MODE,{className:"selector-pseudo",variants:[{begin:":("+ln.join("|")+")"},{begin:":(:)?("+cn.join("|")+")"}]},i.CSS_VARIABLE,{className:"attribute",begin:"\\b("+dn.join("|")+")\\b"},{begin:/:/,end:/[;}{]/,contains:[i.BLOCK_COMMENT,i.HEXCOLOR,i.IMPORTANT,i.CSS_NUMBER_MODE,...c,{begin:/(url|data-uri)\(/,end:/\)/,relevance:0,keywords:{built_in:"url data-uri"},contains:[...c,{className:"string",begin:/[^)]/,endsWithParent:!0,excludeEnd:!0}]},i.FUNCTION_DISPATCH]},{begin:e.lookahead(/@/),end:"[{;]",relevance:0,illegal:/:/,contains:[{className:"keyword",begin:a},{begin:/\s/,endsWithParent:!0,excludeEnd:!0,relevance:0,keywords:{$pattern:/[a-z-]+/,keyword:s,attribute:on.join(" ")},contains:[{begin:/[a-z-]+(?=:)/,className:"attribute"},...c,i.CSS_NUMBER_MODE]}]},{className:"selector-tag",begin:"\\b("+an.join("|")+")\\b"}]}}function Se(t){const e=t.regex,i=e.concat(/[\p{L}_]/u,e.optional(/[\p{L}0-9_.-]*:/u),/[\p{L}0-9_.-]*/u),n=/[\p{L}0-9._:-]+/u,s={className:"symbol",begin:/&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/},a={begin:/\s/,contains:[{className:"keyword",begin:/#?[a-z_][a-z1-9_-]+/,illegal:/\n/}]},o=t.inherit(a,{begin:/\(/,end:/\)/}),c=t.inherit(t.APOS_STRING_MODE,{className:"string"}),d=t.inherit(t.QUOTE_STRING_MODE,{className:"string"}),g={endsWithParent:!0,illegal:/</,relevance:0,contains:[{className:"attr",begin:n,relevance:0},{begin:/=\s*/,relevance:0,contains:[{className:"string",endsParent:!0,variants:[{begin:/"/,end:/"/,contains:[s]},{begin:/'/,end:/'/,contains:[s]},{begin:/[^\s"'=<>`]+/}]}]}]};return{name:"HTML, XML",aliases:["html","xhtml","rss","atom","xjb","xsd","xsl","plist","wsf","svg"],case_insensitive:!0,unicodeRegex:!0,contains:[{className:"meta",begin:/<![a-z]/,end:/>/,relevance:10,contains:[a,d,c,o,{begin:/\[/,end:/\]/,contains:[{className:"meta",begin:/<![a-z]/,end:/>/,contains:[a,o,d,c]}]}]},t.COMMENT(/<!--/,/-->/,{relevance:10}),{begin:/<!\[CDATA\[/,end:/\]\]>/,relevance:10},s,{className:"meta",end:/\?>/,variants:[{begin:/<\?xml/,relevance:10,contains:[d]},{begin:/<\?[a-z][a-z0-9]+/}]},{className:"tag",begin:/<style(?=\s|>)/,end:/>/,keywords:{name:"style"},contains:[g],starts:{end:/<\/style>/,returnEnd:!0,subLanguage:["css","xml"]}},{className:"tag",begin:/<script(?=\s|>)/,end:/>/,keywords:{name:"script"},contains:[g],starts:{end:/<\/script>/,returnEnd:!0,subLanguage:["javascript","handlebars","xml"]}},{className:"tag",begin:/<>|<\/>/},{className:"tag",begin:e.concat(/</,e.lookahead(e.concat(i,e.either(/\/>/,/>/,/\s/)))),end:/\/?>/,contains:[{className:"name",begin:i,relevance:0,starts:g}]},{className:"tag",begin:e.concat(/<\//,e.lookahead(e.concat(i,/>/))),contains:[{className:"name",begin:i,relevance:0},{begin:/>/,relevance:0,endsParent:!0}]}]}}function un(t){const e={className:"attr",begin:/"(\\.|[^\\"\r\n])*"(?=\s*:)/,relevance:1.01},i={match:/[{}[\],:]/,className:"punctuation",relevance:0},n=["true","false","null"],s={scope:"literal",beginKeywords:n.join(" ")};return{name:"JSON",aliases:["jsonc"],keywords:{literal:n},contains:[e,i,t.QUOTE_STRING_MODE,s,t.C_NUMBER_MODE,t.C_LINE_COMMENT_MODE,t.C_BLOCK_COMMENT_MODE],illegal:"\\S"}}function At(t){const e="true false yes no null",i="[\\w#;/?:@&=+$,.~*'()[\\]]+",n={className:"attr",variants:[{begin:/[\w*@][\w*@ :()\./-]*:(?=[ \t]|$)/},{begin:/"[\w*@][\w*@ :()\./-]*":(?=[ \t]|$)/},{begin:/'[\w*@][\w*@ :()\./-]*':(?=[ \t]|$)/}]},s={className:"template-variable",variants:[{begin:/\{\{/,end:/\}\}/},{begin:/%\{/,end:/\}/}]},a={className:"string",relevance:0,begin:/'/,end:/'/,contains:[{match:/''/,scope:"char.escape",relevance:0}]},o={className:"string",relevance:0,variants:[{begin:/"/,end:/"/},{begin:/\S+/}],contains:[t.BACKSLASH_ESCAPE,s]},c=t.inherit(o,{variants:[{begin:/'/,end:/'/,contains:[{begin:/''/,relevance:0}]},{begin:/"/,end:/"/},{begin:/[^\s,{}[\]]+/}]}),d={className:"number",begin:"\\b[0-9]{4}(-[0-9][0-9]){0,2}([Tt \\t][0-9][0-9]?(:[0-9][0-9]){2})?(\\.[0-9]*)?([ \\t])*(Z|[-+][0-9][0-9]?(:[0-9][0-9])?)?\\b"},g={end:",",endsWithParent:!0,excludeEnd:!0,keywords:e,relevance:0},f={begin:/\{/,end:/\}/,contains:[g],illegal:"\\n",relevance:0},y={begin:"\\[",end:"\\]",contains:[g],illegal:"\\n",relevance:0},x=[n,{className:"meta",begin:"^---\\s*$",relevance:10},{className:"string",begin:"[\\|>]([1-9]?[+-])?[ ]*\\n( +)[^ ][^\\n]*\\n(\\2[^\\n]+\\n?)*"},{begin:"<%[%=-]?",end:"[%-]?%>",subLanguage:"ruby",excludeBegin:!0,excludeEnd:!0,relevance:0},{className:"type",begin:"!\\w+!"+i},{className:"type",begin:"!<"+i+">"},{className:"type",begin:"!"+i},{className:"type",begin:"!!"+i},{className:"meta",begin:"&"+t.UNDERSCORE_IDENT_RE+"$"},{className:"meta",begin:"\\*"+t.UNDERSCORE_IDENT_RE+"$"},{className:"bullet",begin:"-(?=[ ]|$)",relevance:0},t.HASH_COMMENT_MODE,{beginKeywords:e,keywords:{literal:e}},d,{className:"number",begin:t.C_NUMBER_RE+"\\b",relevance:0},f,y,a,o],_=[...x];return _.pop(),_.push(c),g.contains=_,{name:"YAML",case_insensitive:!0,aliases:["yml"],contains:x}}function bn(t){const e=t.regex,i=/(?![A-Za-z0-9])(?![$])/,n=e.concat(/[a-zA-Z_\x7f-\xff][a-zA-Z0-9_\x7f-\xff]*/,i),s=e.concat(/(\\?[A-Z][a-z0-9_\x7f-\xff]+|\\?[A-Z]+(?=[A-Z][a-z0-9_\x7f-\xff])){1,}/,i),a=e.concat(/[A-Z]+/,i),o={scope:"variable",match:"\\$+"+n},c={scope:"meta",variants:[{begin:/<\?php/,relevance:10},{begin:/<\?=/},{begin:/<\?/,relevance:.1},{begin:/\?>/}]},d={scope:"subst",variants:[{begin:/\$\w+/},{begin:/\{\$/,end:/\}/}]},g=t.inherit(t.APOS_STRING_MODE,{illegal:null}),f=t.inherit(t.QUOTE_STRING_MODE,{illegal:null,contains:t.QUOTE_STRING_MODE.contains.concat(d)}),y={begin:/<<<[ \t]*(?:(\w+)|"(\w+)")\n/,end:/[ \t]*(\w+)\b/,contains:t.QUOTE_STRING_MODE.contains.concat(d),"on:begin":(z,j)=>{j.data._beginMatch=z[1]||z[2]},"on:end":(z,j)=>{j.data._beginMatch!==z[1]&&j.ignoreMatch()}},x=t.END_SAME_AS_BEGIN({begin:/<<<[ \t]*'(\w+)'\n/,end:/[ \t]*(\w+)\b/}),_=`[ 	
]`,M={scope:"string",variants:[f,g,y,x]},C={scope:"number",variants:[{begin:"\\b0[bB][01]+(?:_[01]+)*\\b"},{begin:"\\b0[oO][0-7]+(?:_[0-7]+)*\\b"},{begin:"\\b0[xX][\\da-fA-F]+(?:_[\\da-fA-F]+)*\\b"},{begin:"(?:\\b\\d+(?:_\\d+)*(\\.(?:\\d+(?:_\\d+)*))?|\\B\\.\\d+)(?:[eE][+-]?\\d+)?"}],relevance:0},U=["false","null","true"],D=["__CLASS__","__DIR__","__FILE__","__FUNCTION__","__COMPILER_HALT_OFFSET__","__LINE__","__METHOD__","__NAMESPACE__","__TRAIT__","die","echo","exit","include","include_once","print","require","require_once","array","abstract","and","as","binary","bool","boolean","break","callable","case","catch","class","clone","const","continue","declare","default","do","double","else","elseif","empty","enddeclare","endfor","endforeach","endif","endswitch","endwhile","enum","eval","extends","final","finally","float","for","foreach","from","global","goto","if","implements","instanceof","insteadof","int","integer","interface","isset","iterable","list","match|0","mixed","new","never","object","or","private","protected","public","readonly","real","return","string","switch","throw","trait","try","unset","use","var","void","while","xor","yield"],P=["Error|0","AppendIterator","ArgumentCountError","ArithmeticError","ArrayIterator","ArrayObject","AssertionError","BadFunctionCallException","BadMethodCallException","CachingIterator","CallbackFilterIterator","CompileError","Countable","DirectoryIterator","DivisionByZeroError","DomainException","EmptyIterator","ErrorException","Exception","FilesystemIterator","FilterIterator","GlobIterator","InfiniteIterator","InvalidArgumentException","IteratorIterator","LengthException","LimitIterator","LogicException","MultipleIterator","NoRewindIterator","OutOfBoundsException","OutOfRangeException","OuterIterator","OverflowException","ParentIterator","ParseError","RangeException","RecursiveArrayIterator","RecursiveCachingIterator","RecursiveCallbackFilterIterator","RecursiveDirectoryIterator","RecursiveFilterIterator","RecursiveIterator","RecursiveIteratorIterator","RecursiveRegexIterator","RecursiveTreeIterator","RegexIterator","RuntimeException","SeekableIterator","SplDoublyLinkedList","SplFileInfo","SplFileObject","SplFixedArray","SplHeap","SplMaxHeap","SplMinHeap","SplObjectStorage","SplObserver","SplPriorityQueue","SplQueue","SplStack","SplSubject","SplTempFileObject","TypeError","UnderflowException","UnexpectedValueException","UnhandledMatchError","ArrayAccess","BackedEnum","Closure","Fiber","Generator","Iterator","IteratorAggregate","Serializable","Stringable","Throwable","Traversable","UnitEnum","WeakReference","WeakMap","Directory","__PHP_Incomplete_Class","parent","php_user_filter","self","static","stdClass"],Z={keyword:D,literal:(z=>{const j=[];return z.forEach(ne=>{j.push(ne),ne.toLowerCase()===ne?j.push(ne.toUpperCase()):j.push(ne.toLowerCase())}),j})(U),built_in:P},K=z=>z.map(j=>j.replace(/\|\d+$/,"")),I={variants:[{match:[/new/,e.concat(_,"+"),e.concat("(?!",K(P).join("\\b|"),"\\b)"),s],scope:{1:"keyword",4:"title.class"}}]},ae=e.concat(n,"\\b(?!\\()"),X={variants:[{match:[e.concat(/::/,e.lookahead(/(?!class\b)/)),ae],scope:{2:"variable.constant"}},{match:[/::/,/class/],scope:{2:"variable.language"}},{match:[s,e.concat(/::/,e.lookahead(/(?!class\b)/)),ae],scope:{1:"title.class",3:"variable.constant"}},{match:[s,e.concat("::",e.lookahead(/(?!class\b)/))],scope:{1:"title.class"}},{match:[s,/::/,/class/],scope:{1:"title.class",3:"variable.language"}}]},Y={scope:"attr",match:e.concat(n,e.lookahead(":"),e.lookahead(/(?!::)/))},ee={relevance:0,begin:/\(/,end:/\)/,keywords:Z,contains:[Y,o,X,t.C_BLOCK_COMMENT_MODE,M,C,I]},te={relevance:0,match:[/\b/,e.concat("(?!fn\\b|function\\b|",K(D).join("\\b|"),"|",K(P).join("\\b|"),"\\b)"),n,e.concat(_,"*"),e.lookahead(/(?=\()/)],scope:{3:"title.function.invoke"},contains:[ee]};ee.contains.push(te);const ie=[Y,X,t.C_BLOCK_COMMENT_MODE,M,C,I],G={begin:e.concat(/#\[\s*\\?/,e.either(s,a)),beginScope:"meta",end:/]/,endScope:"meta",keywords:{literal:U,keyword:["new","array"]},contains:[{begin:/\[/,end:/]/,keywords:{literal:U,keyword:["new","array"]},contains:["self",...ie]},...ie,{scope:"meta",variants:[{match:s},{match:a}]}]};return{case_insensitive:!1,keywords:Z,contains:[G,t.HASH_COMMENT_MODE,t.COMMENT("//","$"),t.COMMENT("/\\*","\\*/",{contains:[{scope:"doctag",match:"@[A-Za-z]+"}]}),{match:/__halt_compiler\(\);/,keywords:"__halt_compiler",starts:{scope:"comment",end:t.MATCH_NOTHING_RE,contains:[{match:/\?>/,scope:"meta",endsParent:!0}]}},c,{scope:"variable.language",match:/\$this\b/},o,te,X,{match:[/const/,/\s/,n],scope:{1:"keyword",3:"variable.constant"}},I,{scope:"function",relevance:0,beginKeywords:"fn function",end:/[;{]/,excludeEnd:!0,illegal:"[$%\\[]",contains:[{beginKeywords:"use"},t.UNDERSCORE_TITLE_MODE,{begin:"=>",endsParent:!0},{scope:"params",begin:"\\(",end:"\\)",excludeBegin:!0,excludeEnd:!0,keywords:Z,contains:["self",G,o,X,t.C_BLOCK_COMMENT_MODE,M,C]}]},{scope:"class",variants:[{beginKeywords:"enum",illegal:/[($"]/},{beginKeywords:"class interface trait",illegal:/[:($"]/}],relevance:0,end:/\{/,excludeEnd:!0,contains:[{beginKeywords:"extends implements"},t.UNDERSCORE_TITLE_MODE]},{beginKeywords:"namespace",relevance:0,end:";",illegal:/[.']/,contains:[t.inherit(t.UNDERSCORE_TITLE_MODE,{scope:"title.class"})]},{beginKeywords:"use",relevance:0,end:";",contains:[{match:/\b(as|const|function)\b/,scope:"keyword"},t.UNDERSCORE_TITLE_MODE]},M,C]}}function gn(t){const e=t.regex,i="HTTP/([32]|1\\.[01])",n=/[A-Za-z][A-Za-z0-9-]*/,s={className:"attribute",begin:e.concat("^",n,"(?=\\:\\s)"),starts:{contains:[{className:"punctuation",begin:/: /,relevance:0,starts:{end:"$",relevance:0}}]}},a=[s,{begin:"\\n\\n",starts:{subLanguage:[],endsWithParent:!0}}];return{name:"HTTP",aliases:["https"],illegal:/\S/,contains:[{begin:"^(?="+i+" \\d{3})",end:/$/,contains:[{className:"meta",begin:i},{className:"number",begin:"\\b\\d{3}\\b"}],starts:{end:/\b\B/,illegal:/\S/,contains:a}},{begin:"(?=^[A-Z]+ (.*?) "+i+"$)",end:/$/,contains:[{className:"string",begin:" ",end:" ",excludeBegin:!0,excludeEnd:!0},{className:"meta",begin:i},{className:"keyword",begin:"[A-Z]+"}],starts:{end:/\b\B/,illegal:/\S/,contains:a}},t.inherit(s,{relevance:0})]}}function ze(t){return{name:"Plain text",aliases:["text","txt"],disableAutodetect:!0}}function mn(t){const e=t.regex;return{name:"Diff",aliases:["patch"],contains:[{className:"meta",relevance:10,match:e.either(/^@@ +-\d+,\d+ +\+\d+,\d+ +@@/,/^\*\*\* +\d+,\d+ +\*\*\*\*$/,/^--- +\d+,\d+ +----$/)},{className:"comment",variants:[{begin:e.either(/Index: /,/^index/,/={3,}/,/^-{3}/,/^\*{3} /,/^\+{3}/,/^diff --git/),end:/$/},{match:/^\*{15}$/}]},{className:"addition",begin:/^\+/,end:/$/},{className:"deletion",begin:/^-/,end:/$/},{className:"addition",begin:/^!/,end:/$/}]}}function je(t){const e=t.regex,i={},n={begin:/\$\{/,end:/\}/,contains:["self",{begin:/:-/,contains:[i]}]};Object.assign(i,{className:"variable",variants:[{begin:e.concat(/\$[\w\d#@][\w\d_]*/,"(?![\\w\\d])(?![$])")},n]});const s={className:"subst",begin:/\$\(/,end:/\)/,contains:[t.BACKSLASH_ESCAPE]},a=t.inherit(t.COMMENT(),{match:[/(^|\s)/,/#.*$/],scope:{2:"comment"}}),o={begin:/<<-?\s*(?=\w+)/,starts:{contains:[t.END_SAME_AS_BEGIN({begin:/(\w+)/,end:/(\w+)/,className:"string"})]}},c={className:"string",begin:/"/,end:/"/,contains:[t.BACKSLASH_ESCAPE,i,s]};s.contains.push(c);const d={match:/\\"/},g={className:"string",begin:/'/,end:/'/},f={match:/\\'/},y={begin:/\$?\(\(/,end:/\)\)/,contains:[{begin:/\d+#[0-9a-f]+/,className:"number"},t.NUMBER_MODE,i]},x=["fish","bash","zsh","sh","csh","ksh","tcsh","dash","scsh"],_=t.SHEBANG({binary:`(${x.join("|")})`,relevance:10}),M={className:"function",begin:/\w[\w\d_]*\s*\(\s*\)\s*\{/,returnBegin:!0,contains:[t.inherit(t.TITLE_MODE,{begin:/\w[\w\d_]*/})],relevance:0},C=["if","then","else","elif","fi","time","for","while","until","in","do","done","case","esac","coproc","function","select"],U=["true","false"],D={match:/(\/[a-z._-]+)+/},P=["break","cd","continue","eval","exec","exit","export","getopts","hash","pwd","readonly","return","shift","test","times","trap","umask","unset"],Z=["alias","bind","builtin","caller","command","declare","echo","enable","help","let","local","logout","mapfile","printf","read","readarray","source","sudo","type","typeset","ulimit","unalias"],K=["autoload","bg","bindkey","bye","cap","chdir","clone","comparguments","compcall","compctl","compdescribe","compfiles","compgroups","compquote","comptags","comptry","compvalues","dirs","disable","disown","echotc","echoti","emulate","fc","fg","float","functions","getcap","getln","history","integer","jobs","kill","limit","log","noglob","popd","print","pushd","pushln","rehash","sched","setcap","setopt","stat","suspend","ttyctl","unfunction","unhash","unlimit","unsetopt","vared","wait","whence","where","which","zcompile","zformat","zftp","zle","zmodload","zparseopts","zprof","zpty","zregexparse","zsocket","zstyle","ztcp"],I=["chcon","chgrp","chown","chmod","cp","dd","df","dir","dircolors","ln","ls","mkdir","mkfifo","mknod","mktemp","mv","realpath","rm","rmdir","shred","sync","touch","truncate","vdir","b2sum","base32","base64","cat","cksum","comm","csplit","cut","expand","fmt","fold","head","join","md5sum","nl","numfmt","od","paste","ptx","pr","sha1sum","sha224sum","sha256sum","sha384sum","sha512sum","shuf","sort","split","sum","tac","tail","tr","tsort","unexpand","uniq","wc","arch","basename","chroot","date","dirname","du","echo","env","expr","factor","groups","hostid","id","link","logname","nice","nohup","nproc","pathchk","pinky","printenv","printf","pwd","readlink","runcon","seq","sleep","stat","stdbuf","stty","tee","test","timeout","tty","uname","unlink","uptime","users","who","whoami","yes"];return{name:"Bash",aliases:["sh","zsh"],keywords:{$pattern:/\b[a-z][a-z0-9._-]+\b/,keyword:C,literal:U,built_in:[...P,...Z,"set","shopt",...K,...I]},contains:[_,t.SHEBANG(),M,y,a,o,D,c,d,g,f,i]}}function St(t){const e=t.regex,i=new RegExp("[\\p{XID_Start}_]\\p{XID_Continue}*","u"),n=["and","as","assert","async","await","break","case","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","match","nonlocal|10","not","or","pass","raise","return","try","while","with","yield"],s={$pattern:/[A-Za-z]\w+|__\w+__/,keyword:n,built_in:["__import__","abs","all","any","ascii","bin","bool","breakpoint","bytearray","bytes","callable","chr","classmethod","compile","complex","delattr","dict","dir","divmod","enumerate","eval","exec","filter","float","format","frozenset","getattr","globals","hasattr","hash","help","hex","id","input","int","isinstance","issubclass","iter","len","list","locals","map","max","memoryview","min","next","object","oct","open","ord","pow","print","property","range","repr","reversed","round","set","setattr","slice","sorted","staticmethod","str","sum","super","tuple","type","vars","zip"],literal:["__debug__","Ellipsis","False","None","NotImplemented","True"],type:["Any","Callable","Coroutine","Dict","List","Literal","Generic","Optional","Sequence","Set","Tuple","Type","Union"]},a={className:"meta",begin:/^(>>>|\.\.\.) /},o={className:"subst",begin:/\{/,end:/\}/,keywords:s,illegal:/#/},c={begin:/\{\{/,relevance:0},d={className:"string",contains:[t.BACKSLASH_ESCAPE],variants:[{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,end:/'''/,contains:[t.BACKSLASH_ESCAPE,a],relevance:10},{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?"""/,end:/"""/,contains:[t.BACKSLASH_ESCAPE,a],relevance:10},{begin:/([fF][rR]|[rR][fF]|[fF])'''/,end:/'''/,contains:[t.BACKSLASH_ESCAPE,a,c,o]},{begin:/([fF][rR]|[rR][fF]|[fF])"""/,end:/"""/,contains:[t.BACKSLASH_ESCAPE,a,c,o]},{begin:/([uU]|[rR])'/,end:/'/,relevance:10},{begin:/([uU]|[rR])"/,end:/"/,relevance:10},{begin:/([bB]|[bB][rR]|[rR][bB])'/,end:/'/},{begin:/([bB]|[bB][rR]|[rR][bB])"/,end:/"/},{begin:/([fF][rR]|[rR][fF]|[fF])'/,end:/'/,contains:[t.BACKSLASH_ESCAPE,c,o]},{begin:/([fF][rR]|[rR][fF]|[fF])"/,end:/"/,contains:[t.BACKSLASH_ESCAPE,c,o]},t.APOS_STRING_MODE,t.QUOTE_STRING_MODE]},g="[0-9](_?[0-9])*",f=`(\\b(${g}))?\\.(${g})|\\b(${g})\\.`,y=`\\b|${n.join("|")}`,x={className:"number",relevance:0,variants:[{begin:`(\\b(${g})|(${f}))[eE][+-]?(${g})[jJ]?(?=${y})`},{begin:`(${f})[jJ]?`},{begin:`\\b([1-9](_?[0-9])*|0+(_?0)*)[lLjJ]?(?=${y})`},{begin:`\\b0[bB](_?[01])+[lL]?(?=${y})`},{begin:`\\b0[oO](_?[0-7])+[lL]?(?=${y})`},{begin:`\\b0[xX](_?[0-9a-fA-F])+[lL]?(?=${y})`},{begin:`\\b(${g})[jJ](?=${y})`}]},_={className:"comment",begin:e.lookahead(/# type:/),end:/$/,keywords:s,contains:[{begin:/# type:/},{begin:/#/,end:/\b\B/,endsWithParent:!0}]},M={className:"params",variants:[{className:"",begin:/\(\s*\)/,skip:!0},{begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:["self",a,x,d,t.HASH_COMMENT_MODE]}]};return o.contains=[d,x,a],{name:"Python",aliases:["py","gyp","ipython"],unicodeRegex:!0,keywords:s,illegal:/(<\/|\?)|=>/,contains:[a,x,{scope:"variable.language",match:/\bself\b/},{beginKeywords:"if",relevance:0},{match:/\bor\b/,scope:"keyword"},d,_,t.HASH_COMMENT_MODE,{match:[/\bdef/,/\s+/,i],scope:{1:"keyword",3:"title.function"},contains:[M]},{variants:[{match:[/\bclass/,/\s+/,i,/\s*/,/\(\s*/,i,/\s*\)/]},{match:[/\bclass/,/\s+/,i]}],scope:{1:"keyword",3:"title.class",6:"title.class.inherited"}},{className:"meta",begin:/^[\t ]*@/,end:/(?=#)|$/,contains:[x,M,d]}]}}const Ie="[A-Za-z$_][0-9A-Za-z$_]*",_t=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends","using"],Ct=["true","false","null","undefined","NaN","Infinity"],Lt=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],Mt=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],$t=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],Nt=["arguments","this","super","console","window","document","localStorage","sessionStorage","module","global"],Tt=[].concat($t,Lt,Mt);function pn(t){const e=t.regex,i=(T,{after:W})=>{const se="</"+T[0].slice(1);return T.input.indexOf(se,W)!==-1},n=Ie,s={begin:"<>",end:"</>"},a=/<[A-Za-z0-9\\._:-]+\s*\/>/,o={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(T,W)=>{const se=T[0].length+T.index,de=T.input[se];if(de==="<"||de===","){W.ignoreMatch();return}de===">"&&(i(T,{after:se})||W.ignoreMatch());let he;const me=T.input.substring(se);if(he=me.match(/^\s*=/)){W.ignoreMatch();return}if((he=me.match(/^\s+extends\s+/))&&he.index===0){W.ignoreMatch();return}}},c={$pattern:Ie,keyword:_t,literal:Ct,built_in:Tt,"variable.language":Nt},d="[0-9](_?[0-9])*",g=`\\.(${d})`,f="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",y={className:"number",variants:[{begin:`(\\b(${f})((${g})|\\.)?|(${g}))[eE][+-]?(${d})\\b`},{begin:`\\b(${f})\\b((${g})\\b|\\.)?|(${g})\\b`},{begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{begin:"\\b0[0-7]+n?\\b"}],relevance:0},x={className:"subst",begin:"\\$\\{",end:"\\}",keywords:c,contains:[]},_={begin:".?html`",end:"",starts:{end:"`",returnEnd:!1,contains:[t.BACKSLASH_ESCAPE,x],subLanguage:"xml"}},M={begin:".?css`",end:"",starts:{end:"`",returnEnd:!1,contains:[t.BACKSLASH_ESCAPE,x],subLanguage:"css"}},C={begin:".?gql`",end:"",starts:{end:"`",returnEnd:!1,contains:[t.BACKSLASH_ESCAPE,x],subLanguage:"graphql"}},U={className:"string",begin:"`",end:"`",contains:[t.BACKSLASH_ESCAPE,x]},D={className:"comment",variants:[t.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,excludeBegin:!0,relevance:0},{className:"variable",begin:n+"(?=\\s*(-)|$)",endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),t.C_BLOCK_COMMENT_MODE,t.C_LINE_COMMENT_MODE]},P=[t.APOS_STRING_MODE,t.QUOTE_STRING_MODE,_,M,C,U,{match:/\$\d+/},y];x.contains=P.concat({begin:/\{/,end:/\}/,keywords:c,contains:["self"].concat(P)});const Z=[].concat(D,x.contains),K=Z.concat([{begin:/(\s*)\(/,end:/\)/,keywords:c,contains:["self"].concat(Z)}]),I={className:"params",begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:c,contains:K},ae={variants:[{match:[/class/,/\s+/,n,/\s+/,/extends/,/\s+/,e.concat(n,"(",e.concat(/\./,n),")*")],scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{match:[/class/,/\s+/,n],scope:{1:"keyword",3:"title.class"}}]},X={relevance:0,match:e.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:"title.class",keywords:{_:[...Lt,...Mt]}},Y={label:"use_strict",className:"meta",relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},ee={variants:[{match:[/function/,/\s+/,n,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:"keyword",3:"title.function"},label:"func.def",contains:[I],illegal:/%/},te={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:"variable.constant"};function ie(T){return e.concat("(?!",T.join("|"),")")}const G={match:e.concat(/\b/,ie([...$t,"super","import"].map(T=>`${T}\\s*\\(`)),n,e.lookahead(/\s*\(/)),className:"title.function",relevance:0},z={begin:e.concat(/\./,e.lookahead(e.concat(n,/(?![0-9A-Za-z$_(])/))),end:n,excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},j={match:[/get|set/,/\s+/,n,/(?=\()/],className:{1:"keyword",3:"title.function"},contains:[{begin:/\(\)/},I]},ne="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+t.UNDERSCORE_IDENT_RE+")\\s*=>",Ee={match:[/const|var|let/,/\s+/,n,/\s*/,/=\s*/,/(async\s*)?/,e.lookahead(ne)],keywords:"async",className:{1:"keyword",3:"title.function"},contains:[I]};return{name:"JavaScript",aliases:["js","jsx","mjs","cjs"],keywords:c,exports:{PARAMS_CONTAINS:K,CLASS_REFERENCE:X},illegal:/#(?![$_A-z])/,contains:[t.SHEBANG({label:"shebang",binary:"node",relevance:5}),Y,t.APOS_STRING_MODE,t.QUOTE_STRING_MODE,_,M,C,U,D,{match:/\$\d+/},y,X,{scope:"attr",match:n+e.lookahead(":"),relevance:0},Ee,{begin:"("+t.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",keywords:"return throw case",relevance:0,contains:[D,t.REGEXP_MODE,{className:"function",begin:ne,returnBegin:!0,end:"\\s*=>",contains:[{className:"params",variants:[{begin:t.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:c,contains:K}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:s.begin,end:s.end},{match:a},{begin:o.begin,"on:begin":o.isTrulyOpeningTag,end:o.end}],subLanguage:"xml",contains:[{begin:o.begin,end:o.end,skip:!0,contains:["self"]}]}]},ee,{beginKeywords:"while if switch catch for"},{begin:"\\b(?!function)"+t.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",returnBegin:!0,label:"func.def",contains:[I,t.inherit(t.TITLE_MODE,{begin:n,className:"title.function"})]},{match:/\.\.\./,relevance:0},z,{match:"\\$"+n,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},contains:[I]},G,te,ae,j,{match:/\$[(.]/}]}}function Ot(t){const e=t.regex,i=pn(t),n=Ie,s=["any","void","number","boolean","string","object","never","symbol","bigint","unknown"],a={begin:[/namespace/,/\s+/,t.IDENT_RE],beginScope:{1:"keyword",3:"title.class"}},o={beginKeywords:"interface",end:/\{/,excludeEnd:!0,keywords:{keyword:"interface extends",built_in:s},contains:[i.exports.CLASS_REFERENCE]},c={className:"meta",relevance:10,begin:/^\s*['"]use strict['"]/},d=["type","interface","public","private","protected","implements","declare","abstract","readonly","enum","override","satisfies"],g={$pattern:Ie,keyword:_t.concat(d),literal:Ct,built_in:Tt.concat(s),"variable.language":Nt},f={className:"meta",begin:"@"+n},y=(C,U,D)=>{const P=C.contains.findIndex(Z=>Z.label===U);if(P===-1)throw new Error("can not find mode to replace");C.contains.splice(P,1,D)};Object.assign(i.keywords,g),i.exports.PARAMS_CONTAINS.push(f);const x=i.contains.find(C=>C.scope==="attr"),_=Object.assign({},x,{match:e.concat(n,e.lookahead(/\s*\?:/))});i.exports.PARAMS_CONTAINS.push([i.exports.CLASS_REFERENCE,x,_]),i.contains=i.contains.concat([f,a,o,_]),y(i,"shebang",t.SHEBANG()),y(i,"use_strict",c);const M=i.contains.find(C=>C.label==="func.def");return M.relevance=0,Object.assign(i,{name:"TypeScript",aliases:["ts","tsx","mts","cts"]}),i}N.registerLanguage("javascript",kt);N.registerLanguage("js",kt);N.registerLanguage("css",hn);N.registerLanguage("html",Se);N.registerLanguage("xml",Se);N.registerLanguage("xhtml",Se);N.registerLanguage("svg",Se);N.registerLanguage("markup",Se);N.registerLanguage("json",un);N.registerLanguage("yaml",At);N.registerLanguage("yml",At);N.registerLanguage("php",bn);N.registerLanguage("http",gn);N.registerLanguage("plaintext",ze);N.registerLanguage("text",ze);N.registerLanguage("txt",ze);N.registerLanguage("csv",ze);N.registerLanguage("diff",mn);N.registerLanguage("bash",je);N.registerLanguage("shell",je);N.registerLanguage("sh",je);N.registerLanguage("zsh",je);N.registerLanguage("python",St);N.registerLanguage("py",St);N.registerLanguage("typescript",Ot);N.registerLanguage("ts",Ot);class fn extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._codeContent=null,this._showShareMenu=!1,this._handleOutsideClick=this._handleOutsideClick.bind(this),this._observer=null,this._highlighted=!1,this._isLoading=!1,this._loadError=null}connectedCallback(){if(this._codeContent=this.textContent,this.src){this._loadFromSrc();return}this.hasAttribute("lazy")?(this.renderPlaceholder(),this._setupLazyObserver()):this.render()}disconnectedCallback(){this._observer&&(this._observer.disconnect(),this._observer=null),document.removeEventListener("click",this._handleOutsideClick)}_setupLazyObserver(){this._observer||(this._observer=new IntersectionObserver(e=>{e[0].isIntersecting&&!this._highlighted&&(this._highlighted=!0,this.render(),this._observer.disconnect(),this._observer=null)},{rootMargin:"100px"}),this._observer.observe(this))}async _loadFromSrc(){const e=this.src;if(e){this._isLoading=!0,this._loadError=null,this._renderLoadingState();try{const i=await fetch(e);if(!i.ok)throw new Error(`HTTP ${i.status}: ${i.statusText}`);const n=await i.text();if(this._codeContent=n,!this.hasAttribute("language")){const s=this._detectLanguageFromUrl(e);s&&this.setAttribute("language",s)}if(!this.hasAttribute("filename")){const s=e.split("/").pop().split("?")[0];s&&this.setAttribute("filename",s)}this._isLoading=!1,this.render(),this.dispatchEvent(new CustomEvent("code-loaded",{detail:{url:e,code:n},bubbles:!0}))}catch(i){this._isLoading=!1,this._loadError=i.message,this._renderErrorState(),this.dispatchEvent(new CustomEvent("code-load-error",{detail:{url:e,error:i.message},bubbles:!0}))}}}_detectLanguageFromUrl(e){const i={js:"javascript",mjs:"javascript",cjs:"javascript",ts:"typescript",tsx:"typescript",jsx:"javascript",py:"python",css:"css",html:"html",htm:"html",json:"json",yaml:"yaml",yml:"yaml",xml:"xml",svg:"xml",sh:"bash",bash:"bash",zsh:"bash",php:"php",diff:"diff",patch:"diff",md:"markdown",markdown:"markdown",txt:"plaintext"},n=e.split("/").pop().split("?")[0].split("#")[0].split(".").pop().toLowerCase();return i[n]||null}_renderLoadingState(){const e=this.theme==="dark";this.shadowRoot.innerHTML=`
      <style>${this.getStyles()}</style>
      <div class="header">
        <div class="label-container" id="code-label">
          <span class="label">Loading...</span>
          ${this.src?`<span class="filename">${this.escapeHtml(this.src.split("/").pop().split("?")[0])}</span>`:""}
        </div>
      </div>
      <div class="code-container" style="padding: 2rem; text-align: center;">
        <div class="loading-spinner" style="
          display: inline-block;
          width: 24px;
          height: 24px;
          border: 2px solid ${e?"#30363d":"#e1e4e8"};
          border-top-color: ${e?"#58a6ff":"#0969da"};
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        "></div>
        <style>
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        </style>
      </div>
    `}_renderErrorState(){const e=this.theme==="dark";this.shadowRoot.innerHTML=`
      <style>${this.getStyles()}</style>
      <div class="header">
        <div class="label-container" id="code-label">
          <span class="label" style="color: ${e?"#f85149":"#cf222e"};">Error</span>
          ${this.src?`<span class="filename">${this.escapeHtml(this.src.split("/").pop().split("?")[0])}</span>`:""}
        </div>
        <div class="header-actions">
          <button class="copy-button" onclick="this.getRootNode().host._loadFromSrc()">Retry</button>
        </div>
      </div>
      <div class="code-container" style="padding: 1.5rem; text-align: center;">
        <div style="color: ${e?"#f85149":"#cf222e"}; margin-bottom: 0.5rem;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style="vertical-align: middle;">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
          </svg>
        </div>
        <div style="color: ${e?"#8b949e":"#57606a"}; font-size: 0.875rem;">
          Failed to load: ${this.escapeHtml(this._loadError||"Unknown error")}
        </div>
        <div style="color: ${e?"#484f58":"#6e7781"}; font-size: 0.75rem; margin-top: 0.25rem;">
          ${this.escapeHtml(this.src)}
        </div>
      </div>
    `}static get observedAttributes(){return["language","label","theme","show-lines","filename","highlight-lines","collapsed","max-lines","max-height","wrap","copy-text","copied-text","show-share","show-download","no-copy","lazy","focus-mode","src"]}attributeChangedCallback(e,i,n){if(this.shadowRoot&&i!==n){if(e==="src"&&n){this._loadFromSrc();return}this.render()}}get language(){return this.getAttribute("language")||"plaintext"}get label(){return this.getAttribute("label")||this.filename||this.language.toUpperCase()}get theme(){return this.getAttribute("theme")||"light"}get showLines(){return this.hasAttribute("show-lines")}get filename(){return this.getAttribute("filename")||""}get highlightLines(){const e=this.getAttribute("highlight-lines");if(!e)return new Set;const i=new Set,n=e.split(",");for(const s of n){const a=s.trim();if(a.includes("-")){const[o,c]=a.split("-").map(Number);for(let d=o;d<=c;d++)i.add(d)}else i.add(Number(a))}return i}get collapsed(){return this.hasAttribute("collapsed")}get maxLines(){const e=this.getAttribute("max-lines");return e?parseInt(e,10):10}get maxHeight(){return this.getAttribute("max-height")||""}get wrap(){return this.hasAttribute("wrap")}get copyText(){return this.getAttribute("copy-text")||"Copy"}get copiedText(){return this.getAttribute("copied-text")||"Copied!"}get showShare(){return this.hasAttribute("show-share")}get showDownload(){return this.hasAttribute("show-download")}get noCopy(){return this.hasAttribute("no-copy")}get lazy(){return this.hasAttribute("lazy")}get focusMode(){return this.hasAttribute("focus-mode")}get src(){return this.getAttribute("src")||""}async copyCode(){const e=(this._codeContent||this.textContent).trim(),i=document.createElement("div");i.innerHTML=e;const n=i.textContent,s=this.shadowRoot.querySelector(".copy-button"),a=this.copyText,o=this.copiedText;try{await navigator.clipboard.writeText(n),s.textContent=o,s.classList.add("copied"),s.setAttribute("aria-label","Code copied to clipboard")}catch(c){console.error("Failed to copy code:",c),s.textContent="Failed",s.classList.add("failed"),s.setAttribute("aria-label","Failed to copy code")}setTimeout(()=>{s.textContent=a,s.classList.remove("copied","failed"),s.setAttribute("aria-label","Copy code to clipboard")},2e3)}downloadCode(){const e=this.getCode(),i=this.filename||`code.${this._getFileExtension()}`,n=new Blob([e],{type:"text/plain"}),s=URL.createObjectURL(n),a=document.createElement("a");a.href=s,a.download=i,document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(s)}_getFileExtension(){return{javascript:"js",js:"js",typescript:"ts",ts:"ts",html:"html",markup:"html",css:"css",json:"json",yaml:"yml",yml:"yml",php:"php",xml:"xml",xhtml:"xhtml",svg:"svg",http:"http",diff:"diff",csv:"csv",plaintext:"txt",text:"txt",txt:"txt"}[this.language]||"txt"}toggleShareMenu(){this._showShareMenu=!this._showShareMenu;const e=this.shadowRoot.querySelector(".share-menu"),i=this.shadowRoot.querySelector(".share-button");this._showShareMenu?(e.style.display="block",i.classList.add("active"),setTimeout(()=>{document.addEventListener("click",this._handleOutsideClick)},0)):(e.style.display="none",i.classList.remove("active"),document.removeEventListener("click",this._handleOutsideClick))}_handleOutsideClick(e){const i=this.shadowRoot.querySelector(".share-menu");i&&!i.contains(e.target)&&this.toggleShareMenu()}async shareViaWebAPI(){if(!navigator.share)return;const e=this.getCode(),i=this.filename||this.label;try{await navigator.share({title:i,text:e}),this.toggleShareMenu()}catch(n){n.name!=="AbortError"&&console.error("Error sharing:",n)}}openInCodePen(){const e=this.getCode(),i=this.language;let n={title:this.filename||this.label||"Code Block Demo",description:"Code shared from code-block component",editors:"111"};["html","markup","xhtml","xml","svg"].includes(i)?(n.html=e,n.editors="100"):i==="css"?(n.css=e,n.editors="010"):["javascript","js"].includes(i)?(n.js=e,n.editors="001"):(n.html=`<pre><code>${this.escapeHtml(e)}</code></pre>`,n.editors="100");const s=document.createElement("form");s.action="https://codepen.io/pen/define",s.method="POST",s.target="_blank";const a=document.createElement("input");a.type="hidden",a.name="data",a.value=JSON.stringify(n),s.appendChild(a),document.body.appendChild(s),s.submit(),document.body.removeChild(s),this.toggleShareMenu()}getStyles(){const e=this.theme==="dark";return`
      :host {
        display: block;
        margin: var(--cb-margin, 1rem 0);
        border-radius: var(--cb-border-radius, 8px);
        overflow: hidden;
        border: 1px solid var(--cb-border-color, ${e?"#30363d":"#e1e4e8"});
        background: var(--cb-bg, ${e?"#0d1117":"#f6f8fa"});
        font-family: var(--cb-font-family, 'Consolas', 'Monaco', 'Courier New', monospace);
        font-size: var(--cb-font-size, 0.875rem);
      }

      .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.5rem 1rem;
        background: var(--cb-header-bg, ${e?"#161b22":"#e1e4e8"});
        border-bottom: 1px solid var(--cb-border-color, ${e?"#30363d":"#d1d5da"});
        gap: 1rem;
      }

      .label-container {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        min-width: 0;
        flex: 1;
      }

      .label {
        font-size: 0.75rem;
        font-weight: 600;
        color: var(--cb-label-color, ${e?"#8b949e":"#586069"});
        text-transform: uppercase;
        letter-spacing: 0.5px;
        flex-shrink: 0;
      }

      .filename {
        font-size: 0.8rem;
        color: var(--cb-filename-color, ${e?"#c9d1d9":"#24292e"});
        font-weight: 500;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-family: var(--cb-font-family, 'Consolas', 'Monaco', 'Courier New', monospace);
      }

      .copy-button {
        background: var(--cb-button-bg, ${e?"#21262d":"#fff"});
        border: 1px solid var(--cb-button-border, ${e?"#30363d":"#d1d5da"});
        border-radius: 4px;
        padding: 4px 12px;
        font-size: 0.75rem;
        font-weight: 500;
        color: var(--cb-button-color, ${e?"#c9d1d9":"#24292e"});
        cursor: pointer;
        transition: all 0.2s ease;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        flex-shrink: 0;
      }

      .copy-button:hover {
        background: var(--cb-button-hover-bg, ${e?"#30363d":"#f3f4f6"});
        border-color: ${e?"#8b949e":"#959da5"};
      }

      .copy-button:focus {
        outline: 2px solid var(--cb-focus-color, ${e?"#58a6ff":"#0366d6"});
        outline-offset: 2px;
      }

      .copy-button:active {
        transform: scale(0.98);
      }

      .copy-button.copied {
        background: var(--cb-success-color, #238636);
        color: white;
        border-color: var(--cb-success-color, #238636);
      }

      .copy-button.failed {
        background: var(--cb-error-color, #da3633);
        color: white;
        border-color: var(--cb-error-color, #da3633);
      }

      .header-actions {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }

      .action-button {
        background: none;
        border: none;
        cursor: pointer;
        padding: 0.25rem;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--cb-label-color, ${e?"#8b949e":"#57606a"});
        transition: all 0.15s ease;
        border-radius: 4px;
      }

      .action-button:hover {
        color: var(--cb-button-color, ${e?"#c9d1d9":"#24292e"});
        background: ${e?"rgba(255,255,255,0.1)":"rgba(0,0,0,0.05)"};
      }

      .action-button:active {
        transform: scale(0.95);
      }

      .action-button.active {
        color: var(--cb-focus-color, ${e?"#58a6ff":"#0969da"});
        background: ${e?"rgba(56, 139, 253, 0.15)":"rgba(9, 105, 218, 0.1)"};
      }

      .action-button svg {
        width: 16px;
        height: 16px;
      }

      .share-container {
        position: relative;
        display: inline-block;
      }

      .share-menu {
        display: none;
        position: absolute;
        top: calc(100% + 4px);
        right: 0;
        background: var(--cb-header-bg, ${e?"#161b22":"#f6f8fa"});
        border: 1px solid var(--cb-border-color, ${e?"#30363d":"#e1e4e8"});
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        min-width: 160px;
        z-index: 1000;
        overflow: hidden;
      }

      .share-menu-item {
        display: flex;
        align-items: center;
        gap: 0.625rem;
        width: 100%;
        padding: 0.5rem 0.75rem;
        background: none;
        border: none;
        color: var(--cb-text-color, ${e?"#c9d1d9":"#24292e"});
        font-size: 0.8125rem;
        font-weight: 500;
        text-align: left;
        cursor: pointer;
        transition: background 0.15s ease;
        border-bottom: 1px solid var(--cb-border-color, ${e?"#30363d":"#e1e4e8"});
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      }

      .share-menu-item:last-child {
        border-bottom: none;
      }

      .share-menu-item:hover {
        background: ${e?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.03)"};
      }

      .share-menu-item:active {
        background: ${e?"rgba(56, 139, 253, 0.15)":"rgba(9, 105, 218, 0.1)"};
      }

      .share-menu-item svg {
        width: 16px;
        height: 16px;
        flex-shrink: 0;
      }

      .code-container {
        display: flex;
        overflow-x: auto;
        background: var(--cb-code-bg, ${e?"#0d1117":"#fff"});
      }

      .line-numbers {
        padding: 1rem 0;
        text-align: right;
        user-select: none;
        background: var(--cb-line-numbers-bg, ${e?"#161b22":"#f6f8fa"});
        border-right: 1px solid var(--cb-border-color, ${e?"#30363d":"#e1e4e8"});
        color: var(--cb-line-numbers-color, ${e?"#484f58":"#959da5"});
        line-height: 1.6;
        flex-shrink: 0;
      }

      .line-numbers span {
        display: block;
        padding: 0 0.75rem;
        min-width: 2.5rem;
      }

      .line-numbers span.highlighted {
        background: var(--cb-highlight-gutter, ${e?"rgba(136, 192, 208, 0.15)":"rgba(255, 235, 59, 0.3)"});
        color: var(--cb-line-numbers-highlight-color, ${e?"#c9d1d9":"#24292e"});
      }

      pre {
        margin: 0;
        padding: 0;
        flex: 1;
        overflow-x: auto;
      }

      code {
        display: block;
        font-family: inherit;
        color: var(--cb-text-color, ${e?"#c9d1d9":"#24292e"});
        background: transparent;
        padding: 1rem;
      }

      .code-line {
        display: block;
        line-height: 1.6;
        padding: 0 0.5rem;
        margin: 0 -0.5rem;
        white-space: pre;
      }

      .code-line.highlighted {
        background: var(--cb-highlight-bg, ${e?"rgba(136, 192, 208, 0.15)":"rgba(255, 235, 59, 0.3)"});
        border-left: 3px solid var(--cb-highlight-border, ${e?"#58a6ff":"#f9a825"});
        margin-left: calc(-0.5rem - 3px);
        padding-left: calc(0.5rem + 3px);
      }

      /* Focus mode - dims non-highlighted lines */
      :host([focus-mode]) .code-line:not(.highlighted) {
        opacity: var(--cb-focus-dim-opacity, 0.4);
        filter: blur(var(--cb-focus-blur, 0.5px));
        transition: opacity 0.2s ease, filter 0.2s ease;
      }

      :host([focus-mode]) .code-line.highlighted {
        opacity: 1;
        filter: none;
      }

      :host([focus-mode]) .line-numbers span:not(.highlighted) {
        opacity: var(--cb-focus-dim-opacity, 0.4);
      }

      /* highlight.js theme - GitHub style with CSS custom properties */
      .hljs-comment,
      .hljs-quote {
        color: var(--cb-comment, ${e?"#8b949e":"#6a737d"});
        font-style: italic;
      }

      .hljs-keyword,
      .hljs-selector-tag,
      .hljs-addition {
        color: var(--cb-keyword, ${e?"#ff7b72":"#d73a49"});
      }

      .hljs-number,
      .hljs-literal,
      .hljs-doctag,
      .hljs-regexp {
        color: var(--cb-number, ${e?"#79c0ff":"#005cc5"});
      }

      .hljs-string,
      .hljs-meta .hljs-meta-string {
        color: var(--cb-string, ${e?"#a5d6ff":"#22863a"});
      }

      .hljs-title,
      .hljs-section,
      .hljs-name,
      .hljs-selector-id,
      .hljs-selector-class {
        color: var(--cb-function, ${e?"#d2a8ff":"#6f42c1"});
      }

      .hljs-attribute,
      .hljs-attr,
      .hljs-variable,
      .hljs-template-variable,
      .hljs-class .hljs-title,
      .hljs-type {
        color: var(--cb-attribute, ${e?"#79c0ff":"#005cc5"});
      }

      .hljs-symbol,
      .hljs-bullet,
      .hljs-subst,
      .hljs-meta,
      .hljs-meta .hljs-keyword,
      .hljs-selector-attr,
      .hljs-selector-pseudo,
      .hljs-link {
        color: var(--cb-meta, ${e?"#ffa657":"#e36209"});
      }

      .hljs-built_in,
      .hljs-deletion {
        color: var(--cb-builtin, ${e?"#ffa198":"#d73a49"});
      }

      .hljs-tag {
        color: var(--cb-tag, ${e?"#7ee787":"#22863a"});
      }

      .hljs-tag .hljs-name {
        color: var(--cb-tag, ${e?"#7ee787":"#22863a"});
      }

      .hljs-tag .hljs-attr {
        color: var(--cb-attribute, ${e?"#79c0ff":"#005cc5"});
      }

      .hljs-emphasis {
        font-style: italic;
      }

      .hljs-strong {
        font-weight: bold;
      }

      /* Diff support - added/removed lines */
      .code-line.diff-add {
        background: var(--cb-diff-add-bg, ${e?"rgba(46, 160, 67, 0.2)":"rgba(46, 160, 67, 0.15)"});
        border-left: 3px solid var(--cb-diff-add-border, ${e?"#3fb950":"#22863a"});
        margin-left: calc(-0.5rem - 3px);
        padding-left: calc(0.5rem + 3px);
      }

      .code-line.diff-remove {
        background: var(--cb-diff-remove-bg, ${e?"rgba(248, 81, 73, 0.2)":"rgba(248, 81, 73, 0.15)"});
        border-left: 3px solid var(--cb-diff-remove-border, ${e?"#f85149":"#cb2431"});
        margin-left: calc(-0.5rem - 3px);
        padding-left: calc(0.5rem + 3px);
      }

      .line-numbers span.diff-add {
        background: var(--cb-diff-add-gutter, ${e?"rgba(46, 160, 67, 0.15)":"rgba(46, 160, 67, 0.1)"});
        color: var(--cb-diff-add-color, ${e?"#3fb950":"#22863a"});
      }

      .line-numbers span.diff-remove {
        background: var(--cb-diff-remove-gutter, ${e?"rgba(248, 81, 73, 0.15)":"rgba(248, 81, 73, 0.1)"});
        color: var(--cb-diff-remove-color, ${e?"#f85149":"#cb2431"});
      }

      .hljs-addition {
        color: var(--cb-diff-add-text, ${e?"#3fb950":"#22863a"});
        background: transparent;
      }

      .hljs-deletion {
        color: var(--cb-diff-remove-text, ${e?"#f85149":"#cb2431"});
        background: transparent;
      }

      /* Collapsible code blocks */
      :host([collapsed]) .code-container {
        position: relative;
      }

      :host([collapsed]) .code-container::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 60px;
        background: linear-gradient(transparent, var(--cb-code-bg, ${e?"#0d1117":"#fff"}));
        pointer-events: none;
      }

      :host([collapsed]) pre {
        overflow: hidden;
      }

      :host([collapsed]) code {
        display: block;
        overflow: hidden;
      }

      .expand-button {
        display: none;
        width: 100%;
        padding: 0.5rem 1rem;
        background: var(--cb-expand-bg, ${e?"#161b22":"#f6f8fa"});
        border: none;
        border-top: 1px solid var(--cb-border-color, ${e?"#30363d":"#e1e4e8"});
        color: var(--cb-expand-color, ${e?"#58a6ff":"#0366d6"});
        font-size: 0.8rem;
        font-weight: 500;
        cursor: pointer;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        transition: background 0.2s;
      }

      .expand-button:hover {
        background: var(--cb-expand-hover-bg, ${e?"#21262d":"#e1e4e8"});
      }

      .expand-button:focus {
        outline: 2px solid var(--cb-focus-color, ${e?"#58a6ff":"#0366d6"});
        outline-offset: -2px;
      }

      :host([collapsed]) .expand-button,
      :host([data-expandable]) .expand-button {
        display: block;
      }

      /* Max height with scroll */
      :host([max-height]) .code-container {
        max-height: var(--cb-max-height);
        overflow-y: auto;
      }

      :host([max-height]) .code-container::-webkit-scrollbar {
        width: 8px;
      }

      :host([max-height]) .code-container::-webkit-scrollbar-track {
        background: var(--cb-scrollbar-track, ${e?"#161b22":"#f6f8fa"});
      }

      :host([max-height]) .code-container::-webkit-scrollbar-thumb {
        background: var(--cb-scrollbar-thumb, ${e?"#30363d":"#d1d5da"});
        border-radius: 4px;
      }

      :host([max-height]) .code-container::-webkit-scrollbar-thumb:hover {
        background: var(--cb-scrollbar-thumb-hover, ${e?"#484f58":"#959da5"});
      }

      /* Word wrap option */
      :host([wrap]) code {
        white-space: pre-wrap;
        word-break: break-word;
        overflow-wrap: break-word;
      }

      :host([wrap]) .code-line {
        white-space: pre-wrap;
        word-break: break-word;
      }

      /* No-copy: prevent text selection */
      :host([no-copy]) code {
        user-select: none;
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
      }

      :host([no-copy]) .code-line {
        user-select: none;
        -webkit-user-select: none;
      }
    `}renderPlaceholder(){const e=(this._codeContent||this.textContent).trim(),i=e.split(`
`),n=this.escapeHtml(e).split(`
`).map(c=>`<span class="code-line">${c||" "}</span>`).join(""),s=this.showLines?`<div class="line-numbers" aria-hidden="true">${i.map((c,d)=>`<span>${d+1}</span>`).join("")}</div>`:"",a=this.filename?`<span class="label">${this.escapeHtml(this.language.toUpperCase())}</span><span class="filename">${this.escapeHtml(this.filename)}</span>`:`<span class="label">${this.escapeHtml(this.label)}</span>`;this.shadowRoot.innerHTML=`
      <style>${this.getStyles()}</style>
      <div class="header">
        <div class="label-container" id="code-label">
          ${a}
        </div>
        <div class="header-actions">
          <button class="copy-button" aria-label="${this.copyText}">${this.copyText}</button>
        </div>
      </div>
      <div class="code-wrapper">
        <div class="code-container">
          ${s}
          <pre><code class="hljs">${n}</code></pre>
        </div>
      </div>
    `;const o=this.shadowRoot.querySelector(".copy-button");o&&o.addEventListener("click",()=>this.copyCode())}render(){const e=(this._codeContent||this.textContent).trim(),i=e.split(`
`),n=this.highlightLines,s=this.language==="diff";let a;try{this.language&&this.language!=="plaintext"&&this.language!=="text"&&this.language!=="txt"?a=N.highlight(e,{language:this.language,ignoreIllegals:!0}).value:a=this.escapeHtml(e)}catch{a=this.escapeHtml(e)}const o=a.split(`
`),c=o.map((Y,ee)=>{const te=ee+1,ie=n.has(te),G=["code-line"];if(ie&&G.push("highlighted"),s){const z=i[ee]||"";z.startsWith("+")&&!z.startsWith("+++")?G.push("diff-add"):z.startsWith("-")&&!z.startsWith("---")&&G.push("diff-remove")}return`<span class="${G.join(" ")}">${Y||" "}</span>`}).join(""),d=this.showLines?`<div class="line-numbers" aria-hidden="true">${o.map((Y,ee)=>{const te=ee+1,ie=n.has(te),G=[];if(ie&&G.push("highlighted"),s){const z=i[ee]||"";z.startsWith("+")&&!z.startsWith("+++")?G.push("diff-add"):z.startsWith("-")&&!z.startsWith("---")&&G.push("diff-remove")}return`<span class="${G.join(" ")}">${te}</span>`}).join("")}</div>`:"",g=this.filename?`<span class="label">${this.escapeHtml(this.language.toUpperCase())}</span><span class="filename">${this.escapeHtml(this.filename)}</span>`:`<span class="label">${this.escapeHtml(this.label)}</span>`,f=this.hasAttribute("collapsed")||this.hasAttribute("max-lines"),y=o.length,x=this.maxLines,_=f&&y>x,M=this.collapsed,C=M?`calc(${x} * 1.6em + 2rem)`:"none",U=this.maxHeight?`--cb-max-height: ${this.maxHeight};`:"",D=M?`max-height: ${C};`:"";this.shadowRoot.innerHTML=`
      <style>${this.getStyles()}</style>
      <div class="header">
        <div class="label-container" id="code-label">
          ${g}
        </div>
        <div class="header-actions">
          ${this.showShare?`
            <div class="share-container">
              <button class="action-button share-button" title="Share code">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M8 12V3M8 3L5 6M8 3l3 3"/>
                  <path d="M3 9v4a1 1 0 001 1h8a1 1 0 001-1V9"/>
                </svg>
              </button>
              <div class="share-menu">
                ${typeof navigator<"u"&&navigator.share?`
                  <button class="share-menu-item share-native">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="12" cy="4" r="2"/>
                      <circle cx="4" cy="8" r="2"/>
                      <circle cx="12" cy="12" r="2"/>
                      <path d="M6 9l4 2M6 7l4-2"/>
                    </svg>
                    Share...
                  </button>
                `:""}
                <button class="share-menu-item share-codepen">
                  <svg viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 0L0 5v6l8 5 8-5V5L8 0zM7 10.5L2 7.5v-2l5 3v2zm1-3l-5-3L8 2l5 2.5-5 3zm1 3v-2l5-3v2l-5 3z"/>
                  </svg>
                  Open in CodePen
                </button>
              </div>
            </div>
          `:""}
          ${this.showDownload?`
            <button class="action-button download-button" title="Download code">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M8 1v10M8 11l-3-3M8 11l3-3"/>
                <path d="M2 12v2a1 1 0 001 1h10a1 1 0 001-1v-2"/>
              </svg>
            </button>
          `:""}
          ${this.noCopy?"":`<button class="copy-button"
                  aria-label="Copy code to clipboard"
                  title="Copy code">${this.escapeHtml(this.copyText)}</button>`}
        </div>
      </div>
      <div class="code-container" role="region" aria-labelledby="code-label" style="${U}${D}">
        ${d}
        <pre><code class="language-${this.language}" tabindex="0">${c}</code></pre>
      </div>
      ${_?`
        <button class="expand-button" aria-expanded="${!M}">
          ${M?`Show all ${y} lines`:"Show less"}
        </button>
      `:""}
    `,_?this.setAttribute("data-expandable",""):this.removeAttribute("data-expandable");const P=this.shadowRoot.querySelector(".copy-button");P&&P.addEventListener("click",()=>this.copyCode());const Z=this.shadowRoot.querySelector(".expand-button");Z&&Z.addEventListener("click",()=>this.toggleCollapsed());const K=this.shadowRoot.querySelector(".share-button");K&&K.addEventListener("click",Y=>{Y.stopPropagation(),this.toggleShareMenu()});const I=this.shadowRoot.querySelector(".share-native");I&&I.addEventListener("click",()=>this.shareViaWebAPI());const ae=this.shadowRoot.querySelector(".share-codepen");ae&&ae.addEventListener("click",()=>this.openInCodePen());const X=this.shadowRoot.querySelector(".download-button");X&&X.addEventListener("click",()=>this.downloadCode())}toggleCollapsed(){this.collapsed?this.removeAttribute("collapsed"):this.setAttribute("collapsed","")}escapeHtml(e){const i=document.createElement("div");return i.textContent=e,i.innerHTML}setCode(e){this._codeContent=e,this.render()}getCode(){return(this._codeContent||this.textContent).trim()}static getSupportedLanguages(){return N.listLanguages()}}customElements.define("code-block",fn);class vn extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._activeIndex=0,this._showShareMenu=!1,this._handleOutsideClick=this._handleOutsideClick.bind(this)}connectedCallback(){requestAnimationFrame(()=>{this.render(),this.setupEventListeners()})}disconnectedCallback(){document.removeEventListener("click",this._handleOutsideClick)}static get observedAttributes(){return["theme","show-share","show-download"]}attributeChangedCallback(e,i,n){this.shadowRoot&&i!==n&&this.render()}get theme(){return this.getAttribute("theme")||"light"}get showShare(){return this.hasAttribute("show-share")}get showDownload(){return this.hasAttribute("show-download")}get codeBlocks(){return Array.from(this.querySelectorAll("code-block"))}get activeIndex(){return this._activeIndex}set activeIndex(e){const i=this.codeBlocks;e>=0&&e<i.length&&(this._activeIndex=e,this.updateActiveTab())}getStyles(){const e=this.theme==="dark";return`
      :host {
        display: block;
        margin: var(--cb-margin, 1rem 0);
        border-radius: var(--cb-border-radius, 8px);
        overflow: hidden;
        border: 1px solid var(--cb-border-color, ${e?"#30363d":"#e1e4e8"});
        background: var(--cb-bg, ${e?"#0d1117":"#f6f8fa"});
        font-family: var(--cb-font-family, 'Consolas', 'Monaco', 'Courier New', monospace);
        font-size: var(--cb-font-size, 0.875rem);
      }

      .tabs {
        display: flex;
        background: var(--cb-header-bg, ${e?"#161b22":"#f6f8fa"});
        border-bottom: 1px solid var(--cb-border-color, ${e?"#30363d":"#e1e4e8"});
        overflow-x: auto;
        scrollbar-width: thin;
      }

      .tabs::-webkit-scrollbar {
        height: 4px;
      }

      .tabs::-webkit-scrollbar-thumb {
        background: var(--cb-scrollbar-thumb, ${e?"#30363d":"#d1d5da"});
        border-radius: 2px;
      }

      .tab {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.625rem 1rem;
        background: transparent;
        border: none;
        border-bottom: 2px solid transparent;
        color: var(--cb-label-color, ${e?"#8b949e":"#57606a"});
        font-family: inherit;
        font-size: 0.8125rem;
        font-weight: 500;
        cursor: pointer;
        white-space: nowrap;
        transition: color 0.15s, border-color 0.15s, background 0.15s;
      }

      .tab:hover {
        color: var(--cb-text-color, ${e?"#c9d1d9":"#24292e"});
        background: ${e?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.03)"};
      }

      .tab:focus-visible {
        outline: 2px solid var(--cb-focus-color, ${e?"#58a6ff":"#0969da"});
        outline-offset: -2px;
      }

      .tab[aria-selected="true"] {
        color: var(--cb-text-color, ${e?"#c9d1d9":"#24292e"});
        border-bottom-color: var(--cb-focus-color, ${e?"#58a6ff":"#0969da"});
        background: var(--cb-code-bg, ${e?"#0d1117":"#fff"});
      }

      .language-badge {
        display: inline-block;
        padding: 0.125rem 0.375rem;
        background: ${e?"rgba(110, 118, 129, 0.4)":"rgba(175, 184, 193, 0.4)"};
        border-radius: 4px;
        font-size: 0.6875rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.02em;
      }

      .content {
        position: relative;
      }

      ::slotted(code-block) {
        display: none !important;
        margin: 0 !important;
        border: none !important;
        border-radius: 0 !important;
      }

      ::slotted(code-block.active) {
        display: block !important;
      }

      /* Header with tabs and actions */
      .header {
        display: flex;
        align-items: stretch;
        background: var(--cb-header-bg, ${e?"#161b22":"#f6f8fa"});
        border-bottom: 1px solid var(--cb-border-color, ${e?"#30363d":"#e1e4e8"});
      }

      .tabs {
        border-bottom: none;
      }

      .header-actions {
        display: flex;
        align-items: center;
        gap: 0.25rem;
        margin-left: auto;
        padding: 0 0.5rem;
      }

      .action-button {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        padding: 0;
        background: transparent;
        border: none;
        border-radius: 4px;
        color: var(--cb-label-color, ${e?"#8b949e":"#57606a"});
        cursor: pointer;
        transition: background 0.15s, color 0.15s;
      }

      .action-button:hover {
        background: ${e?"rgba(255,255,255,0.1)":"rgba(0,0,0,0.08)"};
        color: var(--cb-text-color, ${e?"#c9d1d9":"#24292e"});
      }

      .action-button:focus-visible {
        outline: 2px solid var(--cb-focus-color, ${e?"#58a6ff":"#0969da"});
        outline-offset: 1px;
      }

      .action-button svg {
        width: 16px;
        height: 16px;
      }

      .share-container {
        position: relative;
      }

      .share-menu {
        position: absolute;
        top: 100%;
        right: 0;
        margin-top: 4px;
        min-width: 140px;
        padding: 0.25rem 0;
        background: var(--cb-bg, ${e?"#21262d":"#fff"});
        border: 1px solid var(--cb-border-color, ${e?"#30363d":"#e1e4e8"});
        border-radius: 6px;
        box-shadow: 0 8px 24px ${e?"rgba(0,0,0,0.4)":"rgba(0,0,0,0.12)"};
        z-index: 100;
        opacity: 0;
        visibility: hidden;
        transform: translateY(-4px);
        transition: opacity 0.15s, visibility 0.15s, transform 0.15s;
      }

      .share-menu.open {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
      }

      .share-menu-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        width: 100%;
        padding: 0.5rem 0.75rem;
        background: transparent;
        border: none;
        color: var(--cb-text-color, ${e?"#c9d1d9":"#24292e"});
        font-family: inherit;
        font-size: 0.8125rem;
        text-align: left;
        cursor: pointer;
        transition: background 0.15s;
      }

      .share-menu-item:hover {
        background: ${e?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.04)"};
      }

      .share-menu-item svg {
        width: 16px;
        height: 16px;
        flex-shrink: 0;
      }
    `}render(){const e=this.codeBlocks;if(e.length===0)return;e.forEach((s,a)=>{s.setAttribute("theme",this.theme),a===this._activeIndex?s.classList.add("active"):s.classList.remove("active")});const i=e.map((s,a)=>{const o=s.getAttribute("filename"),c=s.getAttribute("label"),d=s.getAttribute("language")||"plaintext",g=o||c||d.toUpperCase(),f=a===this._activeIndex;return`
        <button
          class="tab"
          role="tab"
          aria-selected="${f}"
          aria-controls="panel-${a}"
          tabindex="${f?"0":"-1"}"
          data-index="${a}"
        >
          <span class="tab-label">${this.escapeHtml(g)}</span>
          ${o?`<span class="language-badge">${d}</span>`:""}
        </button>
      `}).join(""),n=this.showShare||this.showDownload?`
      <div class="header-actions">
        ${this.showDownload?`
          <button class="action-button download-button" aria-label="Download code" title="Download">
            <svg viewBox="0 0 16 16" fill="currentColor">
              <path d="M2.75 14A1.75 1.75 0 0 1 1 12.25v-2.5a.75.75 0 0 1 1.5 0v2.5c0 .138.112.25.25.25h10.5a.25.25 0 0 0 .25-.25v-2.5a.75.75 0 0 1 1.5 0v2.5A1.75 1.75 0 0 1 13.25 14Z"/>
              <path d="M7.25 7.689V2a.75.75 0 0 1 1.5 0v5.689l1.97-1.969a.749.749 0 1 1 1.06 1.06l-3.25 3.25a.749.749 0 0 1-1.06 0L4.22 6.78a.749.749 0 1 1 1.06-1.06l1.97 1.969Z"/>
            </svg>
          </button>
        `:""}
        ${this.showShare?`
          <div class="share-container">
            <button class="action-button share-button" aria-label="Share code" title="Share" aria-haspopup="true" aria-expanded="${this._showShareMenu}">
              <svg viewBox="0 0 16 16" fill="currentColor">
                <path d="M13.5 3a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM15 3a3 3 0 0 1-5.175 2.066l-3.92 2.179a3.005 3.005 0 0 1 0 1.51l3.92 2.179a3 3 0 1 1-.73 1.31l-3.92-2.178a3 3 0 1 1 0-4.133l3.92-2.178A3 3 0 1 1 15 3Zm-1.5 10a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Zm-9-5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"/>
              </svg>
            </button>
            <div class="share-menu ${this._showShareMenu?"open":""}" role="menu">
              ${typeof navigator<"u"&&navigator.share?`
                <button class="share-menu-item web-share-button" role="menuitem">
                  <svg viewBox="0 0 16 16" fill="currentColor">
                    <path d="M13.5 3a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM15 3a3 3 0 0 1-5.175 2.066l-3.92 2.179a3.005 3.005 0 0 1 0 1.51l3.92 2.179a3 3 0 1 1-.73 1.31l-3.92-2.178a3 3 0 1 1 0-4.133l3.92-2.178A3 3 0 1 1 15 3Zm-1.5 10a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Zm-9-5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"/>
                  </svg>
                  Share...
                </button>
              `:""}
              <button class="share-menu-item codepen-button" role="menuitem">
                <svg viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0L0 5.333v5.334L8 16l8-5.333V5.333L8 0zm5.714 9.703L8 13.297l-5.714-3.594V6.297L8 2.703l5.714 3.594v3.406z"/>
                  <path d="M8 4.703L4.286 7.5 8 10.297 11.714 7.5 8 4.703z"/>
                </svg>
                Open in CodePen
              </button>
            </div>
          </div>
        `:""}
      </div>
    `:"";this.shadowRoot.innerHTML=`
      <style>${this.getStyles()}</style>
      <div class="header">
        <div class="tabs" role="tablist" aria-label="Code files">
          ${i}
        </div>
        ${n}
      </div>
      <div class="content">
        <slot></slot>
      </div>
    `}setupEventListeners(){const e=this.shadowRoot.querySelector(".tabs");if(!e)return;e.addEventListener("click",o=>{const c=o.target.closest(".tab");if(c){const d=parseInt(c.dataset.index,10);this.activeIndex=d}}),e.addEventListener("keydown",o=>{const c=this.shadowRoot.querySelectorAll(".tab"),d=this._activeIndex;let g=d;switch(o.key){case"ArrowLeft":g=d>0?d-1:c.length-1;break;case"ArrowRight":g=d<c.length-1?d+1:0;break;case"Home":g=0;break;case"End":g=c.length-1;break;default:return}o.preventDefault(),this.activeIndex=g,c[g].focus()});const i=this.shadowRoot.querySelector(".download-button");i&&i.addEventListener("click",()=>this.downloadCode());const n=this.shadowRoot.querySelector(".share-button");n&&n.addEventListener("click",o=>{o.stopPropagation(),this.toggleShareMenu()});const s=this.shadowRoot.querySelector(".web-share-button");s&&s.addEventListener("click",()=>{this.shareViaWebAPI(),this.toggleShareMenu()});const a=this.shadowRoot.querySelector(".codepen-button");a&&a.addEventListener("click",()=>{this.openInCodePen(),this.toggleShareMenu()})}updateActiveTab(){const e=this.shadowRoot.querySelectorAll(".tab"),i=this.codeBlocks;e.forEach((n,s)=>{const a=s===this._activeIndex;n.setAttribute("aria-selected",a),n.setAttribute("tabindex",a?"0":"-1")}),i.forEach((n,s)=>{s===this._activeIndex?n.classList.add("active"):n.classList.remove("active")}),this.dispatchEvent(new CustomEvent("tab-change",{detail:{index:this._activeIndex,block:i[this._activeIndex]},bubbles:!0}))}escapeHtml(e){const i=document.createElement("div");return i.textContent=e,i.innerHTML}selectTab(e){this.activeIndex=e}getActiveBlock(){return this.codeBlocks[this._activeIndex]}toggleShareMenu(){this._showShareMenu=!this._showShareMenu;const e=this.shadowRoot.querySelector(".share-menu"),i=this.shadowRoot.querySelector(".share-button");e&&e.classList.toggle("open",this._showShareMenu),i&&i.setAttribute("aria-expanded",this._showShareMenu),this._showShareMenu?document.addEventListener("click",this._handleOutsideClick):document.removeEventListener("click",this._handleOutsideClick)}_handleOutsideClick(e){const i=this.shadowRoot.querySelector(".share-container");if(i&&!e.composedPath().includes(i)){this._showShareMenu=!1;const n=this.shadowRoot.querySelector(".share-menu"),s=this.shadowRoot.querySelector(".share-button");n&&n.classList.remove("open"),s&&s.setAttribute("aria-expanded","false"),document.removeEventListener("click",this._handleOutsideClick)}}downloadCode(){const e=this.getActiveBlock();e&&typeof e.downloadCode=="function"&&e.downloadCode()}openInCodePen(){const e=this.codeBlocks;if(e.length===0)return;let i="",n="",s="",a="Code Block Group";e.forEach(f=>{const y=f.language,x=f.getCode(),_=f.filename;["html","markup","xhtml","xml","svg"].includes(y)?(i&&(i+=`

`),_&&(i+=`<!-- ${_} -->
`),i+=x):y==="css"?(n&&(n+=`

`),_&&(n+=`/* ${_} */
`),n+=x):["javascript","js"].includes(y)&&(s&&(s+=`

`),_&&(s+=`// ${_}
`),s+=x),(!a||a==="Code Block Group")&&(a=_||f.label||"Code Block Group")});let o="";o+=i?"1":"0",o+=n?"1":"0",o+=s?"1":"0";const c={title:a,description:"Code shared from code-block-group component",html:i,css:n,js:s,editors:o},d=document.createElement("form");d.action="https://codepen.io/pen/define",d.method="POST",d.target="_blank";const g=document.createElement("input");g.type="hidden",g.name="data",g.value=JSON.stringify(c),d.appendChild(g),document.body.appendChild(d),d.submit(),document.body.removeChild(d)}async shareViaWebAPI(){if(!navigator.share)return;const e=this.codeBlocks;if(e.length===0)return;let i="";e.forEach(n=>{const s=n.filename||n.label||n.language,a=n.getCode();i&&(i+=`

`),i+=`// === ${s} ===
${a}`});try{await navigator.share({title:"Code from code-block-group",text:i})}catch(n){n.name!=="AbortError"&&console.error("Share failed:",n)}}}customElements.define("code-block-group",vn);class wn extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this.isMinimized=!1,this.isMaximized=!1,this.overlay=null,this.showSource=!1,this.sourceCode="",this.showShareMenu=!1,this.handleKeydown=this.handleKeydown.bind(this),this.handleOutsideClick=this.handleOutsideClick.bind(this)}async connectedCallback(){this.render(),this.attachEventListeners(),this.src&&await this.fetchSourceCode()}disconnectedCallback(){this.removeOverlay(),document.removeEventListener("keydown",this.handleKeydown),document.removeEventListener("click",this.handleOutsideClick)}static get observedAttributes(){return["url","title","mode","shadow","src"]}attributeChangedCallback(){this.shadowRoot&&(this.render(),this.attachEventListeners())}get url(){return this.getAttribute("url")||""}get src(){return this.getAttribute("src")||""}get browserTitle(){return this.getAttribute("title")||this.getHostname()}get mode(){return this.getAttribute("mode")||"light"}get hasShadow(){return this.hasAttribute("shadow")}getHostname(){try{return new URL(this.url).hostname}catch{return this.url}}attachEventListeners(){const e=this.shadowRoot.querySelector(".control-button.close"),i=this.shadowRoot.querySelector(".control-button.minimize"),n=this.shadowRoot.querySelector(".control-button.maximize"),s=this.shadowRoot.querySelector(".view-source-button"),a=this.shadowRoot.querySelector(".copy-source-button"),o=this.shadowRoot.querySelector(".share-button"),c=this.shadowRoot.querySelector(".browser-header");e?.addEventListener("click",()=>this.handleClose()),i?.addEventListener("click",()=>this.toggleMinimize()),n?.addEventListener("click",()=>this.toggleMaximize()),s?.addEventListener("click",()=>this.toggleViewSource()),a?.addEventListener("click",()=>this.copySourceCode()),o?.addEventListener("click",d=>{d.stopPropagation(),this.toggleShareMenu()}),c?.addEventListener("dblclick",d=>{const g=d.target;(g.classList.contains("browser-header")||g.classList.contains("controls"))&&this.toggleMaximize()}),this.shadowRoot.querySelector("iframe")?.addEventListener("error",()=>this.handleIframeError())}handleIframeError(){const e=this.shadowRoot.querySelector(".browser-content");e&&(e.innerHTML=`
      <div class="error-state">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        <p>Failed to load content</p>
        <button class="retry-button" onclick="this.getRootNode().host.retryLoad()">Retry</button>
      </div>
    `)}retryLoad(){const e=this.shadowRoot.querySelector(".browser-content");!e||!this.src||(e.innerHTML=`<iframe src="${this.escapeHtml(this.src)}" loading="lazy"></iframe>`,e.querySelector("iframe")?.addEventListener("error",()=>this.handleIframeError()))}async fetchSourceCode(){if(this.src)try{const e=await fetch(this.src);e.ok&&(this.sourceCode=await e.text())}catch(e){console.error("Failed to fetch source code:",e),this.sourceCode="// Failed to load source code"}}toggleViewSource(){this.showSource=!this.showSource,this.updateContentView()}updateContentView(){const e=this.shadowRoot.querySelector(".browser-content"),i=this.shadowRoot.querySelector(".view-source-button");e&&(this.showSource?(e.innerHTML=`
        <div class="source-view">
          <div class="source-header">
            <span class="source-label">Source Code</span>
            <button class="copy-source-button" title="Copy source code">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="5" y="5" width="9" height="9" rx="1"/>
                <path d="M3 11V3a1 1 0 011-1h8"/>
              </svg>
              Copy
            </button>
          </div>
          <pre><code>${this.escapeHtml(this.sourceCode)}</code></pre>
        </div>
      `,i.classList.add("active"),e.querySelector(".copy-source-button")?.addEventListener("click",()=>this.copySourceCode())):(this.src?e.innerHTML=`<iframe src="${this.escapeHtml(this.src)}" loading="lazy"></iframe>`:e.innerHTML="<slot></slot>",i.classList.remove("active")))}async copySourceCode(){if(this.sourceCode)try{await navigator.clipboard.writeText(this.sourceCode);const e=this.shadowRoot.querySelector(".copy-source-button");if(e){const i=e.innerHTML;e.innerHTML=`
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3,8 6,11 13,4"/>
          </svg>
          Copied!
        `,e.classList.add("copied"),setTimeout(()=>{e.innerHTML=i,e.classList.remove("copied")},2e3)}}catch(e){console.error("Failed to copy source code:",e)}}toggleShareMenu(){this.showShareMenu=!this.showShareMenu;const e=this.shadowRoot.querySelector(".share-menu"),i=this.shadowRoot.querySelector(".share-button");this.showShareMenu?(e.style.display="block",i.classList.add("active"),setTimeout(()=>{document.addEventListener("click",this.handleOutsideClick)},0)):(e.style.display="none",i.classList.remove("active"),document.removeEventListener("click",this.handleOutsideClick))}handleOutsideClick(e){const i=this.shadowRoot.querySelector(".share-menu");i&&!i.contains(e.target)&&this.toggleShareMenu()}async shareViaWebAPI(){if(!navigator.share){console.warn("Web Share API not supported");return}const e={title:this.browserTitle||"CSS Demo",text:`Check out this CSS demo: ${this.browserTitle}`,url:this.src||this.url};try{await navigator.share(e),this.toggleShareMenu()}catch(i){i.name!=="AbortError"&&console.error("Error sharing:",i)}}parseHTMLForCodePen(){if(!this.sourceCode)return null;const e=new DOMParser().parseFromString(this.sourceCode,"text/html"),i=Array.from(e.querySelectorAll("style")).map(a=>a.textContent).join(`

`),n=Array.from(e.querySelectorAll("script")).filter(a=>!a.src&&a.type!=="module").map(a=>a.textContent).join(`

`),s=e.body.cloneNode(!0);return s.querySelectorAll("script, style").forEach(a=>a.remove()),{html:s.innerHTML.trim(),css:i.trim(),js:n.trim()}}openInCodePen(){const e=this.parseHTMLForCodePen();if(!e)return;const i={title:this.browserTitle||"CSS Demo",description:`Demo from ${this.url}`,html:e.html,css:e.css,js:e.js,editors:"110"},n=document.createElement("form");n.action="https://codepen.io/pen/define",n.method="POST",n.target="_blank";const s=document.createElement("input");s.type="hidden",s.name="data",s.value=JSON.stringify(i),n.appendChild(s),document.body.appendChild(n),n.submit(),document.body.removeChild(n),this.toggleShareMenu()}handleClose(){this.isMaximized&&this.toggleMaximize()}handleKeydown(e){e.key==="Escape"&&(this.showShareMenu?this.toggleShareMenu():this.isMaximized&&this.toggleMaximize())}createOverlay(){if(this.overlay)return;this.overlay=document.createElement("div"),this.overlay.style.cssText=`
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0, 0, 0, 0.5);
      z-index: 9998;
      cursor: pointer;
      animation: fadeIn 200ms ease;
    `;const e=document.createElement("style");e.textContent=`
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
    `,document.head.appendChild(e),this.overlay.addEventListener("click",()=>this.toggleMaximize()),document.body.appendChild(this.overlay),document.addEventListener("keydown",this.handleKeydown)}removeOverlay(){this.overlay&&(this.overlay.remove(),this.overlay=null),document.removeEventListener("keydown",this.handleKeydown)}toggleMinimize(){const e=this.shadowRoot.querySelector(".browser-content");e&&(this.isMinimized=!this.isMinimized,this.isMinimized?(this.isMaximized&&this.toggleMaximize(),e.style.display="none"):e.style.display="")}toggleMaximize(){const e=this.shadowRoot.querySelector(".control-button.maximize");if(this.isMaximized){this.classList.remove("browser-window-maximized"),this.removeAttribute("role"),this.removeAttribute("aria-modal");const i=this.shadowRoot.querySelector("iframe");i&&(i.style.minHeight=""),this.removeOverlay(),this.isMaximized=!1,e&&(e.setAttribute("aria-label","Maximize window"),e.setAttribute("aria-expanded","false"))}else{this.isMinimized&&this.toggleMinimize(),this.createOverlay(),this.classList.add("browser-window-maximized"),this.setAttribute("role","dialog"),this.setAttribute("aria-modal","true");const i=this.shadowRoot.querySelector("iframe");i&&(i.style.minHeight="calc(90vh - 50px)"),this.isMaximized=!0,e&&(e.setAttribute("aria-label","Restore window"),e.setAttribute("aria-expanded","true"))}}render(){this.shadowRoot.innerHTML=`
      <style>
        :host {
          /* CSS Custom Properties with light mode defaults */
          --browser-window-bg: #ffffff;
          --browser-window-header-bg: #f6f8fa;
          --browser-window-border-color: #d1d5da;
          --browser-window-border-radius: 8px;
          --browser-window-text-color: #24292e;
          --browser-window-text-muted: #586069;
          --browser-window-url-bg: #ffffff;
          --browser-window-shadow: ${this.hasShadow?"0 4px 12px rgba(0, 0, 0, 0.15)":"none"};
          --browser-window-close-color: #ff5f57;
          --browser-window-minimize-color: #febc2e;
          --browser-window-maximize-color: #28c840;
          --browser-window-accent-color: #2563eb;
          --browser-window-hover-bg: #f3f4f6;
          --browser-window-active-bg: #dbeafe;
          --browser-window-content-bg: #ffffff;
          --browser-window-font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          --browser-window-mono-font: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;

          display: flex;
          flex-direction: column;
          margin: 1rem 0;
          border-radius: var(--browser-window-border-radius);
          overflow: hidden;
          border: 1px solid var(--browser-window-border-color);
          background: var(--browser-window-bg);
          box-shadow: var(--browser-window-shadow);
          transition: all 250ms ease-out;
          font-family: var(--browser-window-font-family);

          /* Resizable container */
          resize: both;
          min-width: 280px;
          min-height: 150px;

        }

        /* Auto dark mode based on system preference (when no mode attribute) */
        @media (prefers-color-scheme: dark) {
          :host(:not([mode])) {
            --browser-window-bg: #1c1c1e;
            --browser-window-header-bg: #2c2c2e;
            --browser-window-border-color: #3a3a3c;
            --browser-window-text-color: #e5e5e7;
            --browser-window-text-muted: #98989d;
            --browser-window-url-bg: #1c1c1e;
            --browser-window-hover-bg: #3a3a3c;
            --browser-window-content-bg: #000000;
          }
        }

        /* Explicit dark mode override */
        :host([mode="dark"]) {
          --browser-window-bg: #1c1c1e;
          --browser-window-header-bg: #2c2c2e;
          --browser-window-border-color: #3a3a3c;
          --browser-window-text-color: #e5e5e7;
          --browser-window-text-muted: #98989d;
          --browser-window-url-bg: #1c1c1e;
          --browser-window-hover-bg: #3a3a3c;
          --browser-window-content-bg: #000000;
        }

        /* Explicit light mode override (for users on dark system who want light) */
        :host([mode="light"]) {
          --browser-window-bg: #ffffff;
          --browser-window-header-bg: #f6f8fa;
          --browser-window-border-color: #d1d5da;
          --browser-window-text-color: #24292e;
          --browser-window-text-muted: #586069;
          --browser-window-url-bg: #ffffff;
          --browser-window-hover-bg: #f3f4f6;
          --browser-window-content-bg: #ffffff;
        }

        :host(.browser-window-maximized) {
          position: fixed !important;
          top: 5vh !important;
          left: 5vw !important;
          width: 90vw !important;
          height: 90vh !important;
          z-index: 9999 !important;
          margin: 0 !important;
          resize: none !important;
        }

        @media (prefers-reduced-motion: reduce) {
          :host {
            transition: none;
          }
        }

        .browser-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          background: var(--browser-window-header-bg);
          border-bottom: 1px solid var(--browser-window-border-color);
          cursor: zoom-in;
          user-select: none;
        }

        :host(.browser-window-maximized) .browser-header {
          cursor: zoom-out;
        }

        .controls {
          display: flex;
          gap: 0.5rem;
          align-items: center;
        }

        .control-button {
          /* Touch target size - transparent background */
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: none;
          background: transparent;
          cursor: pointer !important;
          transition: opacity 150ms ease;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: -8px;
        }

        /* Visual circle via pseudo-element */
        .control-button::after {
          content: '';
          width: 12px;
          height: 12px;
          border-radius: 50%;
          transition: opacity 150ms ease;
        }

        /* Larger touch targets on touch devices */
        @media (pointer: coarse) {
          .control-button {
            width: 44px;
            height: 44px;
            margin: -16px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .control-button {
            transition: none;
          }
          .control-button::after {
            transition: none;
          }
        }

        .control-button:hover::after {
          opacity: 0.8;
        }

        .control-button:active::after {
          opacity: 0.6;
          transform: scale(0.9);
        }

        .control-button:focus {
          outline: 2px solid var(--browser-window-accent-color);
          outline-offset: 2px;
        }

        .control-button:focus:not(:focus-visible) {
          outline: none;
        }

        .control-button.close::after {
          background: var(--browser-window-close-color);
        }

        .control-button.minimize::after {
          background: var(--browser-window-minimize-color);
        }

        .control-button.maximize::after {
          background: var(--browser-window-maximize-color);
        }

        .url-bar {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.375rem 0.75rem;
          background: var(--browser-window-url-bg);
          border: 1px solid var(--browser-window-border-color);
          border-radius: 6px;
          font-size: 0.875rem;
          color: var(--browser-window-text-muted);
          cursor: default !important;
        }

        .lock-icon {
          color: var(--browser-window-text-muted);
          font-size: 0.75rem;
        }

        .url-text {
          flex: 1;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          color: var(--browser-window-text-muted);
        }

        .view-source-button,
        .download-button {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--browser-window-text-muted);
          transition: all 150ms ease;
          border-radius: 4px;
        }

        .view-source-button:hover,
        .download-button:hover {
          color: var(--browser-window-text-color);
          background: var(--browser-window-hover-bg);
        }

        .view-source-button:active,
        .download-button:active {
          transform: scale(0.95);
        }

        .view-source-button.active {
          color: var(--browser-window-accent-color);
          background: var(--browser-window-active-bg);
        }

        .download-icon {
          width: 16px;
          height: 16px;
        }

        .share-container {
          position: relative;
          display: inline-block;
        }

        .share-button {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--browser-window-text-muted);
          transition: all 150ms ease;
          border-radius: 4px;
        }

        .share-button:hover {
          color: var(--browser-window-text-color);
          background: var(--browser-window-hover-bg);
        }

        .share-button:active {
          transform: scale(0.95);
        }

        .share-button.active {
          color: var(--browser-window-accent-color);
          background: var(--browser-window-active-bg);
        }

        .share-menu {
          display: none;
          position: absolute;
          top: calc(100% + 4px);
          right: 0;
          background: var(--browser-window-header-bg);
          border: 1px solid var(--browser-window-border-color);
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          min-width: 180px;
          z-index: 1000;
          overflow: hidden;
        }

        .share-menu-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          padding: 0.625rem 1rem;
          background: none;
          border: none;
          color: var(--browser-window-text-color);
          font-size: 0.875rem;
          font-weight: 500;
          text-align: left;
          cursor: pointer;
          transition: background 150ms ease;
          border-bottom: 1px solid var(--browser-window-border-color);
        }

        .share-menu-item:last-child {
          border-bottom: none;
        }

        .share-menu-item:hover {
          background: var(--browser-window-hover-bg);
        }

        .share-menu-item:active {
          background: var(--browser-window-active-bg);
        }

        .share-menu-item svg {
          width: 16px;
          height: 16px;
          flex-shrink: 0;
        }

        .browser-content {
          background: var(--browser-window-content-bg);
          min-height: 200px;
          padding: 0;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        /* Slot fills available space */
        slot {
          display: flex;
          flex-direction: column;
          flex: 1;
          min-height: 0;
        }

        /* Slotted content fills the slot */
        ::slotted(*) {
          flex: 1;
          width: 100%;
          min-height: 0;
        }

        iframe {
          display: block;
          width: 100%;
          border: none;
          flex: 1;
          min-height: 200px;
        }

        ::slotted(img),
        ::slotted(iframe) {
          display: block;
          border: none;
          margin: 0;
        }

        .source-view {
          padding: 0;
          background: var(--browser-window-header-bg);
          min-height: 200px;
          /* Constrain source view height to prevent container expansion */
          max-height: 50vh;
          flex: 1;
          overflow: auto;
          display: flex;
          flex-direction: column;
        }

        .source-header {
          position: sticky;
          top: 0;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1rem;
          background: var(--browser-window-header-bg);
          border-bottom: 1px solid var(--browser-window-border-color);
          backdrop-filter: blur(8px);
        }

        .source-label {
          font-weight: 600;
          font-size: 0.875rem;
          color: var(--browser-window-text-color);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .copy-source-button {
          display: flex;
          align-items: center;
          gap: 0.375rem;
          padding: 0.375rem 0.75rem;
          background: var(--browser-window-bg);
          border: 1px solid var(--browser-window-border-color);
          border-radius: 6px;
          color: var(--browser-window-text-color);
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 150ms ease;
        }

        .copy-source-button:hover {
          background: var(--browser-window-hover-bg);
        }

        .copy-source-button:active {
          transform: scale(0.97);
        }

        .copy-source-button.copied {
          background: #10b981;
          border-color: #10b981;
          color: white;
        }

        .source-view pre {
          margin: 0;
          padding: 1rem;
          background: var(--browser-window-content-bg);
          border: 1px solid var(--browser-window-border-color);
          border-radius: 6px;
          overflow-x: auto;
          font-family: var(--browser-window-mono-font);
          font-size: 0.875rem;
          line-height: 1.6;
        }

        .source-view code {
          color: var(--browser-window-text-color);
          display: block;
          white-space: pre;
        }

        .error-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 3rem 1rem;
          text-align: center;
          color: var(--browser-window-text-muted);
          min-height: 200px;
        }

        .error-state svg {
          margin-bottom: 1rem;
          opacity: 0.5;
        }

        .error-state p {
          margin: 0 0 1rem 0;
          font-size: 0.875rem;
        }

        .retry-button {
          padding: 0.5rem 1rem;
          background: var(--browser-window-accent-color);
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: opacity 150ms ease;
        }

        .retry-button:hover {
          opacity: 0.9;
        }

        .retry-button:active {
          transform: scale(0.98);
        }

        /* Responsive: narrow screens */
        @media (max-width: 480px) {
          .browser-header {
            padding: 0.5rem 0.75rem;
            gap: 0.5rem;
          }

          .url-bar {
            padding: 0.25rem 0.5rem;
            font-size: 0.75rem;
          }

          .url-text {
            max-width: 120px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }

          .view-source-button svg,
          .share-button svg {
            width: 14px;
            height: 14px;
          }
        }

        /* Very narrow: hide URL text */
        @media (max-width: 320px) {
          .url-text {
            display: none;
          }

          .lock-icon {
            display: none;
          }
        }

        /* Touch devices: larger button padding */
        @media (pointer: coarse) {
          .view-source-button,
          .share-button,
          .download-button {
            padding: 0.5rem;
            min-width: 44px;
            min-height: 44px;
          }

          .share-menu-item {
            padding: 0.875rem 1rem;
          }
        }
      </style>
      <div class="browser-header" role="toolbar" aria-label="Window controls">
        <div class="controls">
          <button class="control-button close" aria-label="Close window" tabindex="0"></button>
          <button class="control-button minimize" aria-label="Minimize window" tabindex="0"></button>
          <button class="control-button maximize" aria-label="${this.isMaximized?"Restore window":"Maximize window"}" aria-expanded="${this.isMaximized}" tabindex="0"></button>
        </div>
        <div class="url-bar">
          ${this.url.startsWith("https")?'<span class="lock-icon">🔒</span>':""}
          <span class="url-text" title="${this.escapeHtml(this.url)}">${this.escapeHtml(this.browserTitle)}</span>
          ${this.src?`
            <button class="view-source-button" title="View source code">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="4,6 2,8 4,10"/>
                <polyline points="12,6 14,8 12,10"/>
                <line x1="10" y1="4" x2="6" y2="12"/>
              </svg>
            </button>
            <div class="share-container">
              <button class="share-button" title="Share demo">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M8 12V3M8 3L5 6M8 3l3 3"/>
                  <path d="M3 9v4a1 1 0 001 1h8a1 1 0 001-1V9"/>
                </svg>
              </button>
              <div class="share-menu">
                ${navigator.share?`
                  <button class="share-menu-item" onclick="this.getRootNode().host.shareViaWebAPI()">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="12" cy="4" r="2"/>
                      <circle cx="4" cy="8" r="2"/>
                      <circle cx="12" cy="12" r="2"/>
                      <path d="M6 9l4 2M6 7l4-2"/>
                    </svg>
                    Share...
                  </button>
                `:""}
                <button class="share-menu-item" onclick="this.getRootNode().host.openInCodePen()">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 0L0 5v6l8 5 8-5V5L8 0zM7 10.5L2 7.5v-2l5 3v2zm1-3l-5-3L8 2l5 2.5-5 3zm1 3v-2l5-3v2l-5 3z"/>
                  </svg>
                  Open in CodePen
                </button>
              </div>
            </div>
            <a href="${this.escapeHtml(this.src)}" download class="download-button" title="Download demo HTML file">
              <svg class="download-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M8 1v10M8 11l-3-3M8 11l3-3"/>
                <path d="M2 12v2a1 1 0 001 1h10a1 1 0 001-1v-2"/>
              </svg>
            </a>
          `:""}
        </div>
      </div>
      <div class="browser-content">
        ${this.src?`<iframe src="${this.escapeHtml(this.src)}" loading="lazy"></iframe>`:"<slot></slot>"}
      </div>
    `}escapeHtml(e){const i=document.createElement("div");return i.textContent=e,i.innerHTML}}customElements.define("browser-window",wn);
