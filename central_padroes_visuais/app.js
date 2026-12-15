const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
      function esc(s) {
        return s
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;")
          .replaceAll('"', "&quot;");
      }
      function inline(s) {
        return esc(s)
          .replace(/`([^`]+)`/g, "<code>$1</code>")
          .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      }
      function md(s) {
        let lines = s.split("\n"),
          out = "",
          i = 0;
        while (i < lines.length) {
          let l = lines[i];
          if (!l.trim()) {
            i++;
            continue;
          }
          if (
            l.startsWith("|") &&
            i + 1 < lines.length &&
            /^\|[\s:|-]+\|?$/.test(lines[i + 1])
          ) {
            let cells = (t) =>
              t
                .trim()
                .replace(/^\||\|$/g, "")
                .split("|")
                .map((c) => c.trim());
            out +=
              '<div class="table-wrap"><table><thead><tr>' +
              cells(l)
                .map((c) => '<th scope="col">' + inline(c) + "</th>")
                .join("") +
              "</tr></thead><tbody>";
            i += 2;
            while (i < lines.length && lines[i].startsWith("|")) {
              out +=
                "<tr>" +
                cells(lines[i++])
                  .map((c) => "<td>" + inline(c) + "</td>")
                  .join("") +
                "</tr>";
            }
            out += "</tbody></table></div>";
            continue;
          }
          if (/^[-*] /.test(l)) {
            out += "<ul>";
            while (i < lines.length && /^[-*] /.test(lines[i]))
              out += "<li>" + inline(lines[i++].slice(2)) + "</li>";
            out += "</ul>";
            continue;
          }
          if (/^#{1,6} /.test(l)) {
            out += "<h3>" + inline(l.replace(/^#+ /, "")) + "</h3>";
            i++;
            continue;
          }
          out += "<p>" + inline(l) + "</p>";
          i++;
        }
        let a = el("div", "md");
        a.innerHTML = out;
        return a;
      }
const $=id=>document.getElementById(id);let model,records=[];const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function make(n,num,depth,parent){const title=n.title??n.titulo;if(typeof title!=='string')throw Error('Título ausente em '+num);const content=n.content??n.conteudo??'';const children=n.sections??n.secoes??n.children??n.subsecoes??[];if(!Array.isArray(children)||typeof content!=='string')throw Error('Estrutura inválida em '+num);const d=el('details',depth===0?'screen':'section');d.id='s-'+num.replaceAll('.','-');d.open=depth===0;const summary=el('summary');const heading=el('h'+Math.min(depth+2,6),'',num+'. '+title);summary.append(heading);d.append(summary);const body=el('div','body');for(const text of [n.intro,n.description,content])if(typeof text==='string'&&text.trim())body.append(md(text));d.append(body);const r={d,title,num,parent,children:[],text:norm([title,n.id,n.intro,n.description,content].join(' '))};records.push(r);r.children=children.map((c,i)=>make(c,num+'.'+(i+1),depth+1,r));r.children.forEach(c=>body.append(c.d));if(!body.childElementCount)body.append(el('p','empty','Sem conteúdo documentado.'));return r;}
function go(r){for(let p=r;p;p=p.parent)p.d.open=true;r.d.scrollIntoView({block:'start',behavior:'smooth'});r.d.querySelector('summary').focus({preventScroll:true});}
function tree(){const q=norm($('search').value.trim());function match(r){return !q||r.text.includes(q)||r.children.some(match)}function branch(r,force=false){if(!force&&!match(r))return null;const d=el('details','branch');d.open=!!q;const s=el('summary');const b=el('button','link',r.num+'. '+r.title);b.onclick=e=>{e.preventDefault();e.stopPropagation();go(r);};if(r.children.length){s.append(b);d.append(s);for(const c of r.children){const x=branch(c,force||!!q&&r.text.includes(q));if(x)d.append(x);}return d;}return b;}const nodes=records.filter(r=>!r.parent).map(r=>branch(r)).filter(Boolean);$('tree').replaceChildren(...nodes);if(!nodes.length)$('tree').append(el('p','empty','Nenhum resultado.'));}
async function load(){try{const res=await fetch('../data/central_padroes_visuais/data.json',{cache:'no-store'});if(!res.ok)throw Error('HTTP '+res.status);const next=await res.json();if(!Array.isArray(next.telas))throw Error('O JSON deve conter a lista telas.');records=[];const nodes=[...(next.padroes_compartilhados||[]),...next.telas];const roots=nodes.map((n,i)=>make(n,String(i+1),0,null));model=next;$('title').textContent=next.titulo||'Central de Padrões Visuais';$('document').replaceChildren(...roots.map(r=>r.d));$('status').textContent=next.telas.length+' tela(s) · '+(next.padroes_compartilhados||[]).length+' grupo(s) de padrões · '+(records.length-roots.length)+' seções e subseções · Somente leitura';tree();}catch(e){$('status').textContent='Não foi possível carregar data.json: '+e.message+'. Utilize Live Server ou outro servidor HTTP local.';}}
$('search').oninput=tree;$('reload').onclick=load;$('open').onclick=()=>records.forEach(r=>r.d.open=true);$('close').onclick=()=>records.forEach(r=>r.d.open=false);$('treeOpen').onclick=()=>$('tree').querySelectorAll('details').forEach(d=>d.open=true);$('treeClose').onclick=()=>$('tree').querySelectorAll('details').forEach(d=>d.open=false);$('menu').onclick=()=>{const closed=$('layout').classList.toggle('closed');$('menu').setAttribute('aria-expanded',String(!closed));};const resize=x=>document.documentElement.style.setProperty('--side',Math.max(180,Math.min(540,x,innerWidth*.65))+'px');$('split').onpointerdown=e=>{$('split').setPointerCapture(e.pointerId);};$('split').onpointermove=e=>{if($('split').hasPointerCapture(e.pointerId))resize(e.clientX);};$('split').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();resize($('sidebar').offsetWidth+(e.key==='ArrowLeft'?-20:20));}};load();
