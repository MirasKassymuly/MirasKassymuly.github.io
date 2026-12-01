(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const l of e)if(l.type==="childList")for(const f of l.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&n(f)}).observe(document,{childList:!0,subtree:!0});function o(e){const l={};return e.integrity&&(l.integrity=e.integrity),e.referrerPolicy&&(l.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?l.credentials="include":e.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(e){if(e.ep)return;e.ep=!0;const l=o(e);fetch(e.href,l)}})();const tt=" .,;:!?%$#@",Ae={classic:{id:"classic",label:"Classic",description:"Сбалансированный 10-уровневый градиент",chars:" .:-=+*#%@"},dense:{id:"dense",label:"Dense (70)",description:"Детальная полутоновая шкала из 70 знаков",chars:" .'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$"},punctuation:{id:"punctuation",label:"Punctuation",description:"Только знаки препинания и спецсимволы ASCII",chars:` .',-:;"!?+*=^%&$#@`},minimal:{id:"minimal",label:"Minimal",description:"Контрастный минималистичный набор",chars:" .-+*#"},binary:{id:"binary",label:"Binary",description:"Цифровая матрица из нулей и единиц",chars:" 01"}};function ke(a){let t="",o=0;for(const n of a){const e=n.codePointAt(0)??0;e>=32&&e<=126?t+=n:o+=1}return t.length===0?{chars:Ae.classic.chars,removedCount:o}:t.length===1?{chars:t===" "?" @":` ${t}`,removedCount:o}:{chars:t,removedCount:o}}function at(a){return ke(a).chars}function We(a,t){return a==="custom"?at(t):Ae[a].chars}function st(a,t){const n=(Math.atan2(t,a)*180/Math.PI%180+180)%180;return n<22.5||n>=157.5?"|":n<67.5?"/":n<112.5?"-":"\\"}function ot(a,t,o,n){const e=t*o,l=new Float32Array(e),f=new Array(e).fill(null);if(t<3||o<3)return{magnitudes:l,edgeChars:f};for(let p=1;p<o-1;p+=1){const i=(p-1)*t,m=p*t,u=(p+1)*t;for(let h=1;h<t-1;h+=1){const c=a[i+h-1],S=a[i+h],E=a[i+h+1],x=a[m+h-1],q=a[m+h+1],A=a[u+h-1],$=a[u+h],G=a[u+h+1],d=-c+E-2*x+2*q-A+G,N=-c-2*S-E+A+2*$+G,R=Math.hypot(d,N)*.25,M=m+h;l[M]=R,R>=n&&(f[M]=st(d,N))}}return{magnitudes:l,edgeChars:f}}const Oe={preset:"classic",customChars:" .,;:!?%$#@",cellSize:8,brightness:0,contrast:12,invert:!1,colorMode:"color",backgroundColor:"#0a0a0a",edgeMode:"off",edgeThreshold:65,mirror:!1,fontAspect:.55};function D(a){return a<=0?0:a>=255?255:Math.round(a)}function we(a,t,o){const n=a+t*2.55,e=o*(n-128)+128;return D(e)}function Be(a){const t=a.replace("#","").trim();if(t.length===3){const l=parseInt(t[0]+t[0],16)||0,f=parseInt(t[1]+t[1],16)||0,p=parseInt(t[2]+t[2],16)||0;return[l,f,p]}if(t.length!==6)return[10,10,10];const o=parseInt(t.slice(0,2),16)||0,n=parseInt(t.slice(2,4),16)||0,e=parseInt(t.slice(4,6),16)||0;return[o,n,e]}function nt(a){const[t,o,n]=Be(a);return .2126*t+.7152*o+.0722*n}function rt(a,t,o,n){const e=Math.max(1,Math.floor(t)),l=Math.max(1,Math.floor(o)),f=Math.max(2,n.cellSize),p=n.fontAspect??.55,i=f,m=f/p,u=Math.max(1,Math.floor(e/i)),h=Math.max(1,Math.floor(l/m)),c=u*h,S=We(n.preset,n.customChars),E=S.length-1,q=Math.max(-100,Math.min(100,n.contrast))*2.55,A=259*(q+255)/(255*(259-q)),[$,G,d]=Be(n.backgroundColor),N=new Uint8ClampedArray(c),R=new Uint8ClampedArray(c),M=new Uint8ClampedArray(c),H=new Float32Array(c);for(let C=0;C<h;C+=1){const X=Math.floor(C*m),L=Math.min(l,Math.max(X+1,Math.floor((C+1)*m)));for(let U=0;U<u;U+=1){const O=n.mirror?u-1-U:U,v=Math.floor(O*i),K=Math.min(e,Math.max(v+1,Math.floor((O+1)*i)));let I=0,g=0,ae=0,j=0;const me=Math.max(1,Math.floor((L-X)/4)),_=Math.max(1,Math.floor((K-v)/4));for(let oe=X;oe<L;oe+=me){const ge=oe*e*4;for(let Q=v;Q<K;Q+=_){const ne=ge+Q*4,re=a[ne+3]/255,de=1-re;I+=a[ne]*re+$*de,g+=a[ne+1]*re+G*de,ae+=a[ne+2]*re+d*de,j+=1}}const be=j>0?I/j:$,Y=j>0?g/j:G,pe=j>0?ae/j:d,F=we(be,n.brightness,A),ce=we(Y,n.brightness,A),se=we(pe,n.brightness,A);let W=.2126*F+.7152*ce+.0722*se;n.invert&&(W=255-W);const P=C*u+U;N[P]=F,R[P]=ce,M[P]=se,H[P]=W}}const te=n.edgeMode!=="off"?ot(H,u,h,n.edgeThreshold):null,J=nt(n.backgroundColor)>140,Z=new Array(c),y=new Uint8ClampedArray(c*3);for(let C=0;C<c;C+=1){const X=H[C],L=Math.max(0,Math.min(1,X/255)),U=te?te.edgeChars[C]:null;let O;if(n.edgeMode==="only")O=U??" ";else if(n.edgeMode==="overlay"&&U!==null)O=U;else{const g=Math.min(E,Math.max(0,Math.round(L*E)));O=S[g]}Z[C]=O;const v=C*3,K=U!==null&&n.edgeMode!=="off",I=K?Math.max(.82,L):L;switch(n.colorMode){case"color":{if(n.invert)y[v]=255-N[C],y[v+1]=255-R[C],y[v+2]=255-M[C];else{const g=K?1.2:1.08;y[v]=D(N[C]*g),y[v+1]=D(R[C]*g),y[v+2]=D(M[C]*g)}break}case"green":{const g=.38+.62*I;y[v]=D(74*g),y[v+1]=D(246*g),y[v+2]=D(38*g);break}case"amber":{const g=.4+.6*I;y[v]=D(255*g),y[v+1]=D(176*g),y[v+2]=D(0);break}case"mono":default:{if(J){const g=D(18+(1-I)*70);y[v]=g,y[v+1]=g,y[v+2]=g}else{const g=D(88+I*167);y[v]=g,y[v+1]=g,y[v+2]=g}break}}}return{cols:u,rows:h,chars:Z,colors:y,backgroundColor:n.backgroundColor}}function Me(a){const t=new Array(a.rows);for(let o=0;o<a.rows;o+=1){const n=o*a.cols;t[o]=a.chars.slice(n,n+a.cols).join("")}return t.join(`
`)}function De(a,t,o=10,n=.55){const e=Math.max(4,o),l=Math.round(e/n),f=Math.max(1,Math.round(t.cols*e)),p=Math.max(1,Math.round(t.rows*l));(a.width!==f||a.height!==p)&&(a.width=f,a.height=p);const i=a.getContext("2d",{alpha:!1});if(!i)return;i.fillStyle=t.backgroundColor,i.fillRect(0,0,f,p);const m=Math.max(6,Math.round(l*.92));i.font=`600 ${m}px "JetBrains Mono", "Cascadia Mono", "Consolas", "Courier New", monospace`,i.textBaseline="top",i.textAlign="left";let u="";for(let h=0;h<t.rows;h+=1){const c=h*l,S=h*t.cols;for(let E=0;E<t.cols;E+=1){const x=S+E,q=t.chars[x];if(q===" ")continue;const A=x*3,$=`rgb(${t.colors[A]},${t.colors[A+1]},${t.colors[A+2]})`;$!==u&&(i.fillStyle=$,u=$),i.fillText(q,E*e,c)}}}const Ge=[{id:"orbital",label:"Орбитальная сфера"},{id:"prism",label:"Геометрия и грани"},{id:"horizon",label:"Ретро-горизонт"}];function je(a,t=960,o=600){const n=document.createElement("canvas");n.width=t,n.height=o;const e=n.getContext("2d");if(!e)return n;if(a==="orbital"){const l=e.createLinearGradient(0,0,t,o);l.addColorStop(0,"#090d16"),l.addColorStop(.55,"#101829"),l.addColorStop(1,"#080b12"),e.fillStyle=l,e.fillRect(0,0,t,o),e.strokeStyle="rgba(90, 140, 220, 0.16)",e.lineWidth=2;for(let S=80;S<t;S+=80)e.beginPath(),e.moveTo(S,0),e.lineTo(S,o),e.stroke();for(let S=75;S<o;S+=75)e.beginPath(),e.moveTo(0,S),e.lineTo(t,S),e.stroke();e.save(),e.translate(t*.5,o*.52),e.rotate(-.38),e.strokeStyle="#ff6b3d",e.lineWidth=18,e.beginPath(),e.ellipse(0,0,340,96,0,Math.PI,Math.PI*2),e.stroke(),e.restore();const f=t*.5,p=o*.5,i=185,m=e.createRadialGradient(f-68,p-72,18,f,p,i);m.addColorStop(0,"#ffffff"),m.addColorStop(.22,"#7ce8ff"),m.addColorStop(.58,"#2575fc"),m.addColorStop(.88,"#10254c"),m.addColorStop(1,"#050914"),e.fillStyle=m,e.beginPath(),e.arc(f,p,i,0,Math.PI*2),e.fill(),e.save(),e.translate(t*.5,o*.52),e.rotate(-.38),e.strokeStyle="#ff8a47",e.lineWidth=18,e.beginPath(),e.ellipse(0,0,340,96,0,0,Math.PI),e.stroke(),e.strokeStyle="#ffd166",e.lineWidth=5,e.beginPath(),e.ellipse(0,0,362,108,0,.1,Math.PI-.1),e.stroke(),e.restore();const u=t*.78,h=o*.24,c=e.createRadialGradient(u-14,h-14,4,u,h,46);c.addColorStop(0,"#fff4d6"),c.addColorStop(.5,"#ff9f1c"),c.addColorStop(1,"#3d1e08"),e.fillStyle=c,e.beginPath(),e.arc(u,h,46,0,Math.PI*2),e.fill()}else if(a==="prism"){e.fillStyle="#09090b",e.fillRect(0,0,t,o),e.fillStyle="#1f2937",e.fillRect(90,70,220,460),e.strokeStyle="#e5e7eb",e.lineWidth=10,e.strokeRect(90,70,220,460);const l=e.createLinearGradient(340,110,560,500);l.addColorStop(0,"#34d399"),l.addColorStop(1,"#065f46"),e.fillStyle=l,e.beginPath(),e.moveTo(540,95),e.lineTo(340,510),e.lineTo(540,450),e.closePath(),e.fill();const f=e.createLinearGradient(540,95,780,510);f.addColorStop(0,"#fde047"),f.addColorStop(1,"#ca8a04"),e.fillStyle=f,e.beginPath(),e.moveTo(540,95),e.lineTo(760,510),e.lineTo(540,450),e.closePath(),e.fill(),["#ef4444","#f97316","#eab308","#22c55e","#38bdf8"].forEach((m,u)=>{e.strokeStyle=m,e.lineWidth=12,e.beginPath(),e.moveTo(660,300+u*14),e.lineTo(920,180+u*55),e.stroke()});const i=e.createRadialGradient(200,240,8,200,240,76);i.addColorStop(0,"#ffffff"),i.addColorStop(.6,"#fb7185"),i.addColorStop(1,"#4c0519"),e.fillStyle=i,e.beginPath(),e.arc(200,240,76,0,Math.PI*2),e.fill()}else{const l=e.createLinearGradient(0,0,0,o*.62);l.addColorStop(0,"#0b0719"),l.addColorStop(.55,"#2b103b"),l.addColorStop(1,"#7c1d4d"),e.fillStyle=l,e.fillRect(0,0,t,o*.62);const f=t*.5,p=o*.44,i=155,m=e.createLinearGradient(0,p-i,0,p+i);m.addColorStop(0,"#fff3b0"),m.addColorStop(.5,"#ff7b00"),m.addColorStop(1,"#e01e5a"),e.save(),e.beginPath(),e.arc(f,p,i,0,Math.PI*2),e.clip(),e.fillStyle=m,e.fillRect(f-i,p-i,i*2,i*2),e.fillStyle="#2b103b";for(let c=0;c<6;c+=1){const S=p+18+c*22;e.fillRect(f-i,S,i*2,4+c*2.2)}e.restore(),e.fillStyle="#120a1f",e.beginPath(),e.moveTo(0,o*.62),e.lineTo(150,o*.43),e.lineTo(310,o*.58),e.lineTo(440,o*.49),e.lineTo(620,o*.59),e.lineTo(790,o*.41),e.lineTo(t,o*.57),e.lineTo(t,o*.62),e.closePath(),e.fill();const u=o*.62;e.fillStyle="#090612",e.fillRect(0,u,t,o-u),e.strokeStyle="#2dd4bf",e.lineWidth=3,e.beginPath(),e.moveTo(0,u),e.lineTo(t,u),e.stroke(),e.lineWidth=2;for(let c=-10;c<=10;c+=1)e.beginPath(),e.moveTo(t*.5+c*28,u),e.lineTo(t*.5+c*165,o),e.stroke();const h=[.66,.71,.78,.87,.97];for(const c of h)e.beginPath(),e.moveTo(0,o*c),e.lineTo(t,o*c),e.stroke()}return n}const lt=[{hex:"#0a0a0a",label:"Тёмный студийный"},{hex:"#000000",label:"Чёрный OLED"},{hex:"#06140a",label:"Тёмно-зелёный CRT"},{hex:"#160e04",label:"Тёмно-янтарный CRT"},{hex:"#f4f4f0",label:"Светлая бумага"}];function it(a){const t={...Oe};let o="ascii",n=!1,e=50,l="demo",f="orbital",p="Демо: Орбитальная сфера",i=null,m=0,u=null,h=null,c=null,S=null,E=null,x=0,q=!1;const A=document.createElement("canvas"),$=A.getContext("2d",{willReadFrequently:!0});let G=je(f);const d=document.createElement("video");d.muted=!0,d.playsInline=!0,d.loop=!0,d.setAttribute("role","none"),d.setAttribute("aria-hidden","true");const N=typeof window<"u"&&window.location.pathname.includes("/projects/");a.innerHTML=`
    <div class="studio-shell">
      <header class="topbar">
        <div class="brand-block">
          ${N?'<a class="back-portfolio-link" href="../../index.html#side-project" lang="en">&larr; Portfolio</a>':""}
          <h1 class="brand-title">ASCII STUDIO</h1>
          <span class="brand-badge" lang="en">PURE ASCII 0x20..0x7E</span>
        </div>

        <div class="topbar-controls">
          <div class="segmented" role="group" aria-label="Режим просмотра">
            <button type="button" class="seg-btn" data-view="ascii" aria-pressed="true">ASCII</button>
            <button type="button" class="seg-btn" data-view="split" aria-pressed="false">До / После</button>
            <button type="button" class="seg-btn" data-view="original" aria-pressed="false">Оригинал</button>
          </div>

          <button type="button" class="btn" id="btn-zoom" aria-pressed="false">Масштаб: Вписать</button>
          <button type="button" class="btn" id="btn-preview-txt">Текст</button>
          <button type="button" class="btn" id="btn-copy-txt">Копировать TXT</button>
          <button type="button" class="btn" id="btn-download-txt">Скачать TXT</button>
          <button type="button" class="btn btn-primary" id="btn-download-png">Скачать PNG</button>
        </div>
      </header>

      <div class="workspace">
        <main class="stage-area" id="drop-zone">
          <div class="stage-viewport">
            <div class="canvas-frame" id="canvas-frame" style="--split-pos: 50%;">
              <canvas class="render-canvas" id="ascii-canvas" aria-label="Результат ASCII фильтра"></canvas>
              <canvas class="source-overlay-canvas" id="source-canvas" hidden aria-hidden="true"></canvas>
              <div class="split-divider" id="split-divider" hidden aria-hidden="true"></div>
              <input
                type="range"
                class="split-range-overlay"
                id="split-slider"
                min="0"
                max="100"
                value="50"
                aria-label="Граница сравнения оригинала и ASCII"
                hidden
              />
            </div>

            <div class="drop-overlay" id="drop-overlay" hidden>
              <span class="drop-overlay-title">Отпустите файл для загрузки</span>
              <span class="drop-overlay-sub">Поддерживаются изображения (PNG, JPG, WebP, GIF) и видео (MP4, WebM)</span>
            </div>
          </div>

          <div class="media-bar" id="media-bar" hidden>
            <div class="media-status">
              <span class="live-dot" aria-hidden="true"></span>
              <span id="media-status-text">Поток активен</span>
            </div>
            <div class="topbar-controls">
              <button type="button" class="btn" id="btn-video-toggle">Пауза</button>
              <button type="button" class="btn" id="btn-stop-media">Остановить</button>
            </div>
          </div>
        </main>

        <aside class="sidebar" aria-label="Параметры фильтра">
          <section class="panel-section">
            <h2 class="panel-heading">Источник</h2>
            <input
              type="file"
              id="file-input"
              class="visually-hidden-file"
              accept="image/*,video/*"
            />
            <div class="source-actions">
              <button type="button" class="btn btn-primary" id="btn-upload">Загрузить файл</button>
              <button type="button" class="btn" id="btn-webcam">Веб-камера</button>
            </div>
            <p class="helper-note">Перетащите картинку/видео на холст или вставьте из буфера (Ctrl+V).</p>
            <div class="demo-strip" role="group" aria-label="Демо-сцены">
              ${Ge.map(s=>`
                <button
                  type="button"
                  class="chip-btn"
                  data-demo="${s.id}"
                  aria-pressed="${s.id===f}"
                >${s.label}</button>
              `).join("")}
            </div>
          </section>

          <section class="panel-section">
            <h2 class="panel-heading">Набор символов (ASCII)</h2>
            <div class="preset-grid" role="group" aria-label="Пресеты символов">
              ${Object.values(Ae).map(s=>`
                  <button
                    type="button"
                    class="chip-btn"
                    data-preset="${s.id}"
                    aria-pressed="${s.id===t.preset}"
                  >${s.label}</button>
                `).join("")}
              <button
                type="button"
                class="chip-btn"
                data-preset="custom"
                aria-pressed="false"
              >Custom (Свой)</button>
            </div>

            <div class="field-group">
              <div class="field-label-row">
                <label class="field-label" for="custom-chars-input">Символы от тени к свету</label>
                <span class="field-value" id="charset-len-label">10 зн.</span>
              </div>
              <input
                type="text"
                id="custom-chars-input"
                class="text-input"
                lang="en"
                spellcheck="false"
                value="${tt}"
                aria-describedby="charset-filter-notice"
              />
              <p class="filter-notice" id="charset-filter-notice" hidden>
                Не-ASCII символы (кириллица) автоматически исключены.
              </p>
            </div>
          </section>

          <section class="panel-section">
            <h2 class="panel-heading">Цветовой режим и фон</h2>
            <div class="color-mode-grid" role="group" aria-label="Цветовой режим">
              <button type="button" class="chip-btn" data-color="color" aria-pressed="true">Оригинал RGB</button>
              <button type="button" class="chip-btn" data-color="mono" aria-pressed="false">Монохром Ч/Б</button>
              <button type="button" class="chip-btn" data-color="green" aria-pressed="false" lang="en">Phosphor Green</button>
              <button type="button" class="chip-btn" data-color="amber" aria-pressed="false" lang="en">Amber CRT</button>
            </div>

            <div class="field-group">
              <div class="field-label-row">
                <label class="field-label" for="bg-color-picker">Цвет фона</label>
                <span class="field-value" id="bg-hex-label" lang="en">${t.backgroundColor}</span>
              </div>
              <div class="bg-swatch-row">
                ${lt.map(s=>`
                  <button
                    type="button"
                    class="swatch-btn"
                    data-bg="${s.hex}"
                    aria-label="Фон: ${s.label}"
                    aria-pressed="${s.hex===t.backgroundColor}"
                    style="--swatch-hex: ${s.hex};"
                  ></button>
                `).join("")}
                <input
                  type="color"
                  id="bg-color-picker"
                  class="color-picker-input"
                  value="${t.backgroundColor}"
                  aria-label="Произвольный цвет фона"
                />
              </div>
            </div>
          </section>

          <section class="panel-section">
            <h2 class="panel-heading">Детализация и тон</h2>

            <div class="field-group">
              <div class="field-label-row">
                <label class="field-label" for="slider-cell">Размер символов</label>
                <output class="field-value" id="val-cell" for="slider-cell">${t.cellSize} px</output>
              </div>
              <input type="range" id="slider-cell" min="4" max="22" step="1" value="${t.cellSize}" />
            </div>

            <div class="field-group">
              <div class="field-label-row">
                <label class="field-label" for="slider-contrast">Контраст</label>
                <output class="field-value" id="val-contrast" for="slider-contrast">+${t.contrast}</output>
              </div>
              <input type="range" id="slider-contrast" min="-80" max="80" step="1" value="${t.contrast}" />
            </div>

            <div class="field-group">
              <div class="field-label-row">
                <label class="field-label" for="slider-brightness">Яркость</label>
                <output class="field-value" id="val-brightness" for="slider-brightness">${t.brightness}</output>
              </div>
              <input type="range" id="slider-brightness" min="-80" max="80" step="1" value="${t.brightness}" />
            </div>

            <div class="checkbox-row">
              <label class="checkbox-label" for="chk-invert">
                <input type="checkbox" id="chk-invert" class="visually-hidden" />
                <span>Инверсия яркости</span>
              </label>
              <label class="checkbox-label" for="chk-mirror">
                <input type="checkbox" id="chk-mirror" class="visually-hidden" />
                <span>Отразить по горизонтали</span>
              </label>
            </div>
          </section>

          <section class="panel-section">
            <h2 class="panel-heading">Контурный режим (Sobel)</h2>
            <div class="segmented segmented-full" role="group" aria-label="Режим контуров">
              <button type="button" class="seg-btn" data-edge="off" aria-pressed="true">Выкл</button>
              <button type="button" class="seg-btn" data-edge="overlay" aria-pressed="false">Поверх</button>
              <button type="button" class="seg-btn" data-edge="only" aria-pressed="false">Только / \\ | -</button>
            </div>

            <div class="field-group" id="edge-threshold-group">
              <div class="field-label-row">
                <label class="field-label" for="slider-edge">Порог границ</label>
                <output class="field-value" id="val-edge" for="slider-edge">${t.edgeThreshold}</output>
              </div>
              <input
                type="range"
                id="slider-edge"
                min="15"
                max="200"
                step="1"
                value="${t.edgeThreshold}"
                disabled
              />
            </div>

            <button type="button" class="btn btn-block-top" id="btn-reset">
              Сбросить настройки
            </button>
          </section>
        </aside>
      </div>

      <footer class="telemetry-bar">
        <ul class="telemetry-list">
          <li class="telemetry-item">Источник: <strong id="stat-source">${p}</strong></li>
          <li class="telemetry-item">Сетка: <strong id="stat-grid">--</strong></li>
          <li class="telemetry-item">Символов: <strong id="stat-chars">--</strong></li>
          <li class="telemetry-item">Рендер: <strong id="stat-ms">--</strong></li>
        </ul>
        <span class="toast-status" id="toast-status" role="status" aria-live="polite"></span>
      </footer>

      <dialog class="ascii-dialog" id="txt-dialog" closedby="any" aria-labelledby="txt-dialog-title">
        <div class="dialog-header">
          <h2 class="dialog-title" id="txt-dialog-title">Текстовое представление ASCII</h2>
          <form method="dialog" class="dialog-actions">
            <button type="button" class="btn btn-primary" id="btn-dialog-copy">Скопировать</button>
            <button type="submit" class="btn" value="close">Закрыть</button>
          </form>
        </div>
        <pre class="ascii-pre" role="region" aria-labelledby="txt-dialog-title" tabindex="0"><code id="txt-dialog-code" lang="en"></code></pre>
      </dialog>
    </div>
  `;const R=a.querySelector("#ascii-canvas"),M=a.querySelector("#source-canvas"),H=a.querySelector("#canvas-frame"),te=a.querySelector("#split-divider"),J=a.querySelector("#split-slider"),Z=a.querySelector("#drop-zone"),y=a.querySelector("#drop-overlay"),C=a.querySelector("#media-bar"),X=a.querySelector("#media-status-text"),L=a.querySelector("#btn-video-toggle"),U=a.querySelector("#btn-stop-media"),O=a.querySelector("#file-input"),v=a.querySelector("#btn-upload"),K=a.querySelector("#btn-webcam"),I=a.querySelector("#custom-chars-input"),g=a.querySelector("#charset-len-label"),ae=a.querySelector("#charset-filter-notice"),j=a.querySelector("#bg-color-picker"),me=a.querySelector("#bg-hex-label"),_=a.querySelector("#slider-cell"),be=a.querySelector("#val-cell"),Y=a.querySelector("#slider-contrast"),pe=a.querySelector("#val-contrast"),F=a.querySelector("#slider-brightness"),ce=a.querySelector("#val-brightness"),se=a.querySelector("#chk-invert"),W=a.querySelector("#chk-mirror"),P=a.querySelector("#slider-edge"),oe=a.querySelector("#val-edge"),ge=a.querySelector("#btn-reset"),Q=a.querySelector("#btn-zoom"),ne=a.querySelector("#btn-preview-txt"),re=a.querySelector("#btn-copy-txt"),de=a.querySelector("#btn-download-txt"),ze=a.querySelector("#btn-download-png"),Ne=a.querySelector("#stat-source"),He=a.querySelector("#stat-grid"),Xe=a.querySelector("#stat-chars"),_e=a.querySelector("#stat-ms"),Ee=a.querySelector("#toast-status"),ue=a.querySelector("#txt-dialog"),Le=a.querySelector("#txt-dialog-code"),ve=a.querySelector("#btn-dialog-copy"),Ye=typeof CSS<"u"&&!CSS.supports("accent-color","auto");function le(s){if(!Ye)return;const r=Number(s.min)||0,b=Number(s.max)||100,B=((Number(s.value)||0)-r)/Math.max(1,b-r)*100;s.style.setProperty("--progress",`${B.toFixed(1)}%`)}function T(s){Ee.textContent=s,S!==null&&window.clearTimeout(S),S=window.setTimeout(()=>{Ee.textContent=""},2800)}function he(){x+=1,u!==null&&(window.cancelAnimationFrame(u),u=null),d.onloadeddata=null,d.onerror=null,d.pause(),h&&(h.getTracks().forEach(s=>s.stop()),h=null),c&&(URL.revokeObjectURL(c),c=null),d.removeAttribute("src"),d.srcObject=null,C.hidden=!0,q&&(t.mirror=!1,W.checked=!1,q=!1)}function Te(){const s=We(t.preset,t.customChars);if(g.textContent=`${s.length} зн.`,t.preset==="custom"){const r=ke(I.value);ae.hidden=r.removedCount===0}else I.value=s,ae.hidden=!0}function qe(){a.querySelectorAll("[data-view]").forEach(s=>{s.setAttribute("aria-pressed",String(s.dataset.view===o))}),o==="ascii"?(M.hidden=!0,te.hidden=!0,J.hidden=!0):o==="split"?(M.hidden=!1,te.hidden=!1,J.hidden=!1,H.style.setProperty("--split-pos",`${e}%`)):(M.hidden=!1,te.hidden=!0,J.hidden=!0,H.style.setProperty("--split-pos","100%"))}function ye(s,r,b){if(!$||r<1||b<1)return;const B=Math.min(1,1280/Math.max(r,b)),z=Math.max(1,Math.round(r*B)),V=Math.max(1,Math.round(b*B));(A.width!==z||A.height!==V)&&(A.width=z,A.height=V);const Ke=performance.now();$.clearRect(0,0,z,V),$.drawImage(s,0,0,z,V);const Qe=$.getImageData(0,0,z,V),ee=rt(Qe.data,z,V,t);i=ee;const et=Math.max(7,Math.min(14,Math.round(1080/Math.max(40,ee.cols))));if(De(R,ee,et,t.fontAspect??.55),o!=="ascii"){(M.width!==R.width||M.height!==R.height)&&(M.width=R.width,M.height=R.height);const ie=M.getContext("2d");ie&&(ie.save(),t.mirror&&(ie.translate(M.width,0),ie.scale(-1,1)),ie.drawImage(s,0,0,M.width,M.height),ie.restore())}m=performance.now()-Ke,Ne.textContent=`${p} (${r}×${b})`,He.textContent=`${ee.cols} × ${ee.rows}`,Xe.textContent=(ee.cols*ee.rows).toLocaleString("ru-RU"),_e.textContent=`${m.toFixed(1)} мс`}function k(){if(l==="video"||l==="webcam"){d.readyState>=2&&d.videoWidth>0&&ye(d,d.videoWidth,d.videoHeight);return}ye(G,G.width,G.height)}function $e(){u!==null&&window.cancelAnimationFrame(u);const s=()=>{if(l!=="video"&&l!=="webcam"){u=null;return}!d.paused&&!d.ended&&d.readyState>=2&&ye(d,d.videoWidth,d.videoHeight),u=window.requestAnimationFrame(s)};u=window.requestAnimationFrame(s)}function Se(s){he(),l="demo",f=s;const r=Ge.find(b=>b.id===s);p=`Демо: ${r?r.label:s}`,G=je(s),a.querySelectorAll("[data-demo]").forEach(b=>{b.setAttribute("aria-pressed",String(b.dataset.demo===s))}),k()}function Ve(s){he();const r=x,b=URL.createObjectURL(s),w=new Image;w.onload=()=>{if(r!==x){URL.revokeObjectURL(b);return}l="image",p=s.name||"Изображение",a.querySelectorAll("[data-demo]").forEach(V=>{V.setAttribute("aria-pressed","false")});const B=document.createElement("canvas");B.width=Math.max(1,w.naturalWidth),B.height=Math.max(1,w.naturalHeight);const z=B.getContext("2d");z&&z.drawImage(w,0,0),URL.revokeObjectURL(b),G=B,k(),T("Изображение загружено")},w.onerror=()=>{URL.revokeObjectURL(b),r===x&&T("Не удалось прочитать изображение")},w.src=b}function Je(s){he();const r=x;l="video",p=s.name||"Видео",a.querySelectorAll("[data-demo]").forEach(b=>{b.setAttribute("aria-pressed","false")}),c=URL.createObjectURL(s),d.src=c,C.hidden=!1,L.hidden=!1,L.textContent="Пауза",X.textContent=`Видео: ${p}`,d.onloadeddata=()=>{r===x&&(d.play().catch(()=>{r===x&&(L.textContent="Пуск")}),k(),$e(),T("Видео запущено"))},d.onerror=()=>{r===x&&(Se(f),T("Не удалось воспроизвести видео"))}}function Ce(s){s&&(s.type.startsWith("video/")?Je(s):s.type.startsWith("image/")?Ve(s):T("Поддерживаются только изображения и видео"))}async function Ze(){if(!navigator.mediaDevices?.getUserMedia){T("Веб-камера недоступна в этом браузере");return}const s=++x;let r=s;try{const b=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720}},audio:!1});if(s!==x){b.getTracks().forEach(w=>w.stop());return}if(he(),r=x,h=b,l="webcam",p="Веб-камера",t.mirror||(t.mirror=!0,W.checked=!0,q=!0),a.querySelectorAll("[data-demo]").forEach(w=>{w.setAttribute("aria-pressed","false")}),d.srcObject=b,C.hidden=!1,L.hidden=!0,X.textContent="Прямой эфир с веб-камеры",await d.play(),r!==x)return;k(),$e(),T("Веб-камера подключена")}catch{if(r!==x)return;T("Доступ к веб-камере отклонён или устройство не найдено")}}v.addEventListener("click",()=>O.click()),O.addEventListener("change",()=>{Ce(O.files?.[0]),O.value=""}),K.addEventListener("click",()=>{Ze()}),L.addEventListener("click",()=>{d.paused?(d.play(),L.textContent="Пауза"):(d.pause(),L.textContent="Пуск")}),U.addEventListener("click",()=>{Se(f),T("Поток остановлен")}),a.querySelectorAll("[data-demo]").forEach(s=>{s.addEventListener("click",()=>{const r=s.dataset.demo;Se(r)})});let fe=0;Z.addEventListener("dragenter",s=>{s.preventDefault(),fe+=1,y.hidden=!1}),Z.addEventListener("dragover",s=>{s.preventDefault()}),Z.addEventListener("dragleave",()=>{fe=Math.max(0,fe-1),fe===0&&(y.hidden=!0)}),Z.addEventListener("drop",s=>{s.preventDefault(),fe=0,y.hidden=!0,Ce(s.dataTransfer?.files?.[0])}),window.addEventListener("paste",s=>{const r=s.clipboardData?.items;if(r){for(const b of r)if(b.type.startsWith("image/")){const w=b.getAsFile();if(w){Ce(w);break}}}}),a.querySelectorAll("[data-view]").forEach(s=>{s.addEventListener("click",()=>{o=s.dataset.view,qe(),k()})}),J.addEventListener("input",()=>{e=Number(J.value),H.style.setProperty("--split-pos",`${e}%`)}),Q.addEventListener("click",()=>{n=!n,Q.setAttribute("aria-pressed",String(n)),Q.textContent=n?"Масштаб: 100%":"Масштаб: Вписать",H.classList.toggle("zoom-actual",n)});function Ie(s){t.preset=s,a.querySelectorAll("[data-preset]").forEach(r=>{r.setAttribute("aria-pressed",String(r.dataset.preset===s))}),s==="custom"&&(I.value=t.customChars),Te(),k()}a.querySelectorAll("[data-preset]").forEach(s=>{s.addEventListener("click",()=>{Ie(s.dataset.preset)})}),I.addEventListener("input",()=>{t.preset="custom",a.querySelectorAll("[data-preset]").forEach(r=>{r.setAttribute("aria-pressed",String(r.dataset.preset==="custom"))});const s=ke(I.value);t.customChars=s.chars,ae.hidden=s.removedCount===0,g.textContent=`${s.chars.length} зн.`,k()}),a.querySelectorAll("[data-color]").forEach(s=>{s.addEventListener("click",()=>{t.colorMode=s.dataset.color,a.querySelectorAll("[data-color]").forEach(r=>{r.setAttribute("aria-pressed",String(r.dataset.color===t.colorMode))}),k()})});function xe(s){t.backgroundColor=s.toLowerCase(),me.textContent=t.backgroundColor,j.value=t.backgroundColor,a.querySelectorAll("[data-bg]").forEach(r=>{r.setAttribute("aria-pressed",String(r.dataset.bg===t.backgroundColor))}),k()}a.querySelectorAll("[data-bg]").forEach(s=>{s.addEventListener("click",()=>{s.dataset.bg&&xe(s.dataset.bg)})}),j.addEventListener("input",()=>{xe(j.value)}),_.addEventListener("input",()=>{t.cellSize=Number(_.value),be.textContent=`${t.cellSize} px`,le(_),k()}),Y.addEventListener("input",()=>{t.contrast=Number(Y.value),pe.textContent=t.contrast>0?`+${t.contrast}`:`${t.contrast}`,le(Y),k()}),F.addEventListener("input",()=>{t.brightness=Number(F.value),ce.textContent=t.brightness>0?`+${t.brightness}`:`${t.brightness}`,le(F),k()}),se.addEventListener("change",()=>{t.invert=se.checked,k()}),W.addEventListener("change",()=>{t.mirror=W.checked,q=!1,k()}),a.querySelectorAll("[data-edge]").forEach(s=>{s.addEventListener("click",()=>{t.edgeMode=s.dataset.edge,a.querySelectorAll("[data-edge]").forEach(r=>{r.setAttribute("aria-pressed",String(r.dataset.edge===t.edgeMode))}),P.disabled=t.edgeMode==="off",k()})}),P.addEventListener("input",()=>{t.edgeThreshold=Number(P.value),oe.textContent=`${t.edgeThreshold}`,le(P),k()}),ge.addEventListener("click",()=>{const s=l==="webcam";q=s,Object.assign(t,Oe,{mirror:s}),_.value=String(t.cellSize),be.textContent=`${t.cellSize} px`,Y.value=String(t.contrast),pe.textContent=`+${t.contrast}`,F.value=String(t.brightness),ce.textContent=`${t.brightness}`,se.checked=t.invert,W.checked=t.mirror,P.value=String(t.edgeThreshold),oe.textContent=`${t.edgeThreshold}`,P.disabled=!0,a.querySelectorAll("[data-edge]").forEach(r=>{r.setAttribute("aria-pressed",String(r.dataset.edge==="off"))}),a.querySelectorAll("[data-color]").forEach(r=>{r.setAttribute("aria-pressed",String(r.dataset.color===t.colorMode))}),xe(t.backgroundColor),Ie(t.preset),[_,Y,F,P].forEach(le),T("Настройки сброшены")});function Pe(s){ve.textContent=s,E!==null&&window.clearTimeout(E),E=window.setTimeout(()=>{ve.textContent="Скопировать"},2e3)}function Re(s,r){const b=URL.createObjectURL(s),w=document.createElement("a");w.href=b,w.download=r,w.click(),window.setTimeout(()=>{URL.revokeObjectURL(b)},1e3)}async function Ue(){if(!i)return;const s=Me(i);try{await navigator.clipboard.writeText(s),ue.open&&Pe("Скопировано!"),T("ASCII-текст скопирован в буфер")}catch{Le.textContent=s,ue.open?Pe("Выделите вручную"):ue.showModal(),T("Выделите и скопируйте текст из окна")}}re.addEventListener("click",()=>{Ue()}),ve.addEventListener("click",()=>{Ue()}),ne.addEventListener("click",()=>{i&&(Le.textContent=Me(i),ue.open||ue.showModal())}),de.addEventListener("click",()=>{if(!i)return;const s=i,r=Me(s),b=new Blob([r],{type:"text/plain;charset=us-ascii"});Re(b,`ascii-art-${s.cols}x${s.rows}.txt`),T("Файл .TXT сохранён")}),ze.addEventListener("click",()=>{if(!i)return;const s=i,r=document.createElement("canvas");De(r,s,12,t.fontAspect??.55),r.toBlob(b=>{b&&(Re(b,`ascii-studio-${s.cols}x${s.rows}.png`),T("Изображение .PNG сохранено"))},"image/png")}),[_,Y,F,P].forEach(le),Te(),qe(),k()}const Fe=document.querySelector("#app");Fe&&it(Fe);
