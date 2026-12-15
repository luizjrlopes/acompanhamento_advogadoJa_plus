"""Confere a apresentação no Chromium com os roteiros da fonte central."""
import json
import os
from pathlib import Path
import shutil
import sys

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / 'data/dados/jornadas.json'
OFFLINE = ROOT / 'prototipo/dist/Visualizador_Autocontido.html'
CHROME = Path(os.environ.get('PROGRAMFILES', '')) / 'Google/Chrome/Application/chrome.exe'


def unique(steps):
    result = {}
    for step in steps:
        result.setdefault(step['pageRef'], step)
    return list(result.values())


def check(page, key, steps, index):
    expected = steps[index]
    report = page.evaluate("""() => {
      const {pageRef,stateRef,presentation}=VisualizadorEstado.snapshot();
      return [pageRef,stateRef,presentation.route,presentation.index,presentation.length,
              document.querySelector('#stepLabel').textContent,
              document.querySelector('#stateSelect').value,
              [...document.querySelectorAll('[data-tool="states"] .control:not([hidden]) select')].map(s=>s.id)];
    }""")
    assert report[:5] == [expected['pageRef'],expected['stateRef'],key,index,len(steps)], report
    assert f'{index+1}/{len(steps)}' in report[5], report
    assert report[6]==str(expected['stateRef']), report
    if key.startswith(('J01/','J02/','J03/','J04/','J10/','J11/')):
        assert not {'oabSelect','onlineSelect','officeSelect'}.intersection(report[7]),report
    if not key.startswith(('J01/','J11/')):
        assert 'profileSelect' not in report[7],report
    page.wait_for_function("""() => document.querySelector('#count').textContent.includes('controles')
       && document.querySelector('#appFrame').contentDocument?.querySelector('[data-node-ref]')""",
       timeout=8000)


def run(page, journeys):
    page.wait_for_function("window.VisualizadorEstado && document.querySelector('#loading').hidden")
    panel = lambda name: page.locator(f'[data-panel="{name}"]').click()
    click = lambda name: page.locator('#'+name).evaluate('b=>b.click()')
    panel('catalog')
    groups = page.locator('#navTree > details').evaluate_all(
        "groups=>groups.map(g=>[g.dataset.journey,[...g.querySelectorAll('button')].map(b=>b.dataset.page)])")
    assert [g[0] for g in groups] == [j['id'] for j in journeys]
    headings = page.locator('#navTree > details > summary').all_inner_texts()
    for heading,j in zip(headings,journeys,strict=True):
        assert all(value in heading for value in (j['id'],j['catalog']['person'],j['catalog']['purpose'])),heading
        assert 'Jornada ' in heading
    for (_, ids), j in zip(groups, journeys):
        assert ids == [s['pageRef'] for s in unique(s for p in j['paths'] for s in p['steps'])], j['id']
    for term in ('João','Maria','André'):
        import unicodedata
        query = unicodedata.normalize('NFD',term).encode('ascii','ignore').decode().lower()
        page.fill('#search',query)
        matches = page.locator('#navTree > details').evaluate_all("groups=>groups.map(g=>g.dataset.journey)")
        assert matches == [j['id'] for j in journeys if term in j['catalog']['person']],matches
    page.fill('#search','')
    page.click('#closeTools')
    count = 0
    for n, journey in enumerate(journeys):
        route = journey['paths'][0]
        key = journey['id']+'/'+route['id']
        steps = unique(route['steps'])
        for i in range(len(steps)):
            if i:
                page.click('#nextStep')
            check(page,key,steps,i)
            if i:
                page.click('#prevStep')
                check(page,key,steps,i-1)
                page.click('#nextStep')
                check(page,key,steps,i)
            else:
                assert page.is_disabled('#prevStep')
            count += 1
        panel('journey')
        assert page.locator('#pathSelect').input_value() == key
        assert page.locator('#journeyIndex [aria-current=step]').get_attribute('data-ref') == steps[-1]['pageRef']
        page.click('#closeTools')
        panel('catalog')
        assert page.locator('#navTree [aria-current=step]').get_attribute('data-page') == steps[-1]['pageRef']
        page.click('#closeTools')
        if n+1 < len(journeys):
            assert journeys[n+1]['id'] in page.locator('#stepLabel').inner_text()
            page.click('#nextStep')
        else:
            assert page.is_disabled('#nextStep')
        print(journey['id'],len(steps),'telas OK',flush=True)
    print('Principais',count,'passos, todas as transições OK',flush=True)
    panel('journey')
    menu=page.locator('#journeyIndex [data-route]').evaluate_all("""routes=>routes.map(r=>
       [r.dataset.route,[...r.querySelectorAll('[data-step]')].map(b=>[b.dataset.ref,+b.dataset.state])])""")
    expected = [(j['id']+'/'+p['id'],unique(p['steps'])) for j in journeys for p in j['paths']]
    assert menu == [[key,[[s['pageRef'],s['stateRef']] for s in steps]] for key,steps in expected]
    page.click('#closeTools')
    for key,steps in expected:
        page.evaluate("""key=>{
           const select=document.querySelector('#pathSelect');
           select.value=key;
           select.dispatchEvent(new Event('change'));
        }""",key)
        for i in range(len(steps)):
            if i:
                click('nextStep')
            check(page,key,steps,i)
        for i in reversed(range(len(steps)-1)):
            click('prevStep')
            check(page,key,steps,i)
    print(len(expected),'roteiros,',sum(len(s) for _,s in expected),'posições OK',flush=True)


def interactions(page):
    # Atalhos, estados e retorno à posição guardada, inclusive em telas estreitas.
    def panel(name):
        page.click(f'[data-panel="{name}"]')
        assert page.locator('#toolDialog').evaluate('d=>d.scrollWidth<=d.clientWidth+1')
    def screen(journey, ref):
        panel('catalog')
        page.locator('#search').fill(ref)
        page.locator(f'#navTree [data-journey="{journey}"] [data-page="{ref}"]').click()
        page.wait_for_function("id=>VisualizadorEstado.snapshot().pageRef===id",arg=ref)
    def snap():
        return page.evaluate('VisualizadorEstado.snapshot()')
    for width in (390,768,1366):
        page.set_viewport_size({'width':width,'height':850})
        screen('J02','login')
        assert snap()['presentation']['route'].startswith('J02/')
        page.click('#nextStep')
        assert snap()['pageRef']=='password_recovery'
        page.click('#prevStep')
        panel('journey')
        page.locator('[data-extra="J02"] > summary').click()
        box=page.locator('[data-extra="J02"] details').filter(has=page.locator('[data-ref="login"]'))
        box.locator('summary').click()
        box.locator('[data-ref="login"][data-state="1"]').click()
        assert snap()['stateRef']==1
        panel('journey')
        assert page.locator('#journeyIndex [aria-current=step]').get_attribute('data-state')=='1'
        page.click('#closeTools')
        panel('states')
        page.locator('#stateSelect').select_option('0')
        page.click('#applyTools')
        assert snap()['stateRef']==0
        print(width,'px · estados e tela compartilhada OK',flush=True)
    screen('J03','client_contact_preferences')
    frame=page.frame_locator('#appFrame')
    frame.get_by_text('Salvar preferências',exact=True).first.click()
    page.wait_for_function("VisualizadorEstado.snapshot().pageRef==='consents'")
    assert snap()['presentation']['index']==3
    panel('catalog')
    assert page.locator('#navTree [aria-current=step]').get_attribute('data-page')=='consents'
    page.click('#closeTools')
    panel('journey')
    page.get_by_role('button',name='Retomar J03',exact=False).click()
    assert snap()['pageRef']=='client_contact_preferences'
    page.click('#nextStep')
    assert snap()['pageRef']=='consents'
    page.click('#nextStep')
    assert snap()['pageRef']=='client_onboarding_complete'
    assert not snap()['session'].get('consents')
    print('Simulação independente e retomada OK',flush=True)


if __name__ == '__main__':
    data = json.loads(SOURCE.read_bytes())
    journeys = [j for j in data if j.get('official') and not j.get('transversal')]
    assert [j['id'] for j in journeys] == [f'J{i:02}' for i in range(1,12)]
    with sync_playwright() as pw:
        chrome=os.environ.get('CHROMIUM') or shutil.which('chromium') or (str(CHROME) if CHROME.exists() else None)
        browser=pw.chromium.launch(executable_path=chrome,headless=True)
        page=browser.new_page(offline=len(sys.argv)==1,viewport={'width':1366,'height':920})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)[:160]))
        page.set_default_timeout(12000)
        page.goto(sys.argv[1] if len(sys.argv)>1 else OFFLINE.as_uri())
        try:
            run(page,journeys)
            interactions(page)
            assert not errors,errors[:3]
        finally:
            if errors:print(errors[:3])
            browser.close()
