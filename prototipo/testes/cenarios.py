"""Testa os exemplos de apresentação e a simulação do Protótipo V2."""
from pathlib import Path
import json
import os
import shutil
import sys

from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
chrome = Path(os.environ.get('PROGRAMFILES','')) / 'Google/Chrome/Application/chrome.exe'
url = sys.argv[1] if len(sys.argv)>1 else (root/'prototipo/dist/Visualizador_Autocontido.html').as_uri()
journeys = [j for j in json.loads((root/'data/dados/jornadas.json').read_bytes()) if j.get('official')]

def check(page):
    frame = page.frame_locator('#appFrame')
    def ready():
        page.wait_for_function("""() => document.querySelector('#count').textContent.includes('controles')
             && document.querySelector('#appFrame').contentDocument?.querySelector('[data-node-ref]')""")
    def panel(key):
        page.locator('[data-panel="'+key+'"]').click()
    def choose(j, screen, path=None):
        panel('journey')
        group = page.locator('#journeyIndex > details[data-journey="'+j+'"]')
        steps = group.locator('[data-step][data-ref="'+screen+'"]')
        if path:
            steps = group.locator('[data-route="'+j+'/'+path+'"] [data-step][data-ref="'+screen+'"]')
        steps.first.evaluate('button=>button.click()')
        ready()
        assert page.evaluate('VisualizadorEstado.snapshot().pageRef')==screen
    def mode(value):
        panel('journey')
        page.select_option('#dataMode',value)
        ready()
        assert page.evaluate('VisualizadorEstado.snapshot().dataMode')==value
    def field(name):
        return frame.locator('[data-node-ref="'+name+'"]').first
    def value(name):
        return field(name).input_value()
    def text():
        return frame.locator('body').text_content()
    ready()
    assert page.evaluate("VisualizadorEstado.snapshot().dataMode")== 'presentation'
    visited=set()
    def show(j,screen,path=None):
        choose(j,screen,path)
        visited.add(j)
        print(j,screen,path or '',flush=True)
    show('J01','identification')
    assert (value('n15'),value('n18'))==('João','Santos')
    assert value('contact_n15')=='joao.santos@example.test'
    assert value('address_n35')=='São Paulo'
    assert set(value('security_n15'))=={'•'}
    assert not value('n41')
    mode('simulation')
    assert not value('n15')
    field('n15').fill('Teste')
    mode('presentation')
    assert value('n15')=='João'
    mode('simulation')
    assert value('n15')=='Teste'
    mode('presentation')
    show('J01','registration_review')
    assert all(s in text() for s in ['João Santos','joao.santos@example.test','Rua das Acácias']),text()[:600]
    show('J01','account_type')
    assert field('n17').is_checked()
    show('J01','identification','A01.01-cad')
    assert value('n15')=='Helena'
    show('J02','password_recovery')
    assert value('n11')=='maria.oliveira@example.test'
    show('J03','client_location_confirm')
    assert 'São Paulo — SP' in text()
    show('J03','consents')
    assert not field('n26').is_checked() and not field('privacy_check').is_checked()
    show('J04','client_profile')
    assert 'Maria Oliveira' in text() and 'maria.oliveira@example.test' in text()
    show('J05','lawyer_professional')
    assert value('academic__v0_cap_18')=='Faculdade Horizonte'
    assert value('professional__v0_cap_18')=='Dra. Helena Martins'
    show('J05','lawyer_review')
    assert 'Helena Martins' in text() and 'Faculdade Horizonte' in text(),text()[:600]
    show('J06','lawyer_validacao_da_oab')
    assert frame.locator('input').first.input_value()=='000002'
    show('J07','lawyer_home')
    assert 'André Mendes' in text()
    show('J08','office_create')
    assert frame.locator('input').first.input_value()=='Alameda Advocacia'
    show('J09','office_home')
    assert 'Alameda Advocacia' in text() and 'Renata Rocha' in text()
    show('J09','office_equipe_juridica')
    assert 'Beatriz Lima' in text()
    mode('simulation')
    assert 'Nenhum advogado na equipe.' in text()
    mode('presentation')
    show('J10','ia_home')
    assert value('v0_cap_25')=='ITBI restituição'
    for screen in ('ia_results','ia_saved'):
        show('J10',screen)
        assert 'EREsp 1.493.162/DF' in text()
    mode('simulation')
    assert 'Nenhum julgado salvo.' in text()
    mode('presentation')
    show('J11','student_home')
    assert 'Estudos de Beatriz' in text()
    show('J11','student_home','A12.01')
    assert 'Estudos de Larissa' in text()
    for path,period in [('C11.03','5º período'),('A12.03','9º período')]:
        show('J11','student_academic',path)
        assert frame.locator('input').nth(2).input_value()==period
    def options(j,screen,controls,states=None):
        choose(j,screen)
        panel('states')
        visible=page.locator('[data-tool="states"] select:visible').evaluate_all('els=>els.map(el=>el.id)')
        assert set(visible)==set(controls.split()),(j,screen,visible)
        values=page.locator('#stateSelect option').evaluate_all('els=>els.map(el=>Number(el.value))')
        if states is not None:
            assert values==states,(j,screen,values)
        page.click('#closeTools')
        return values

    options('J06','lawyer_home','stateSelect notificationSelect',[2,3])
    options('J07','lawyer_home','stateSelect onlineSelect notificationSelect',[0,1,3])
    lawyer=options('J07','plans','stateSelect')
    client=options('J04','plans','stateSelect')
    assert set(lawyer).isdisjoint(client) and 48 in lawyer and 0 in client
    options('J04','client_profile','stateSelect',[0,1])
    options('J03','client_location_confirm','',[0])
    options('J04','notifications','stateSelect notificationSelect')
    options('J03','registration_legal_document','stateSelect',[0,1])
    options('J05','registration_legal_document','stateSelect',[2,3])
    options('J08','office_home','stateSelect officeSelect')
    options('J09','office_home','stateSelect',[2,8])
    options('J10','ia_home','')
    options('J11','student_home','stateSelect studentSelect profileSelect')
    panel('states')
    page.select_option('#profileSelect','lawyer')
    ready()
    assert 'Estudos de Larissa' in text()
    panel('journey')
    assert page.locator('[data-extra="J04"] [data-ref="plans"][data-state="48"]').count()==0
    assert page.locator('[data-extra="J06"] [data-ref="lawyer_home"][data-state="0"]').count()==0
    page.click('#closeTools')
    print('Estados por jornada, perfil e tela OK')
    assert visited=={j['id'] for j in journeys}
    print(len(visited),'jornadas com exemplos OK')

if __name__=='__main__':
    with sync_playwright() as pw:
        executable=os.environ.get('CHROMIUM') or shutil.which('chromium') or (str(chrome) if chrome.exists() else None)
        browser=pw.chromium.launch(executable_path=executable,headless=True)
        page=browser.new_page(offline=url.startswith('file:'),viewport={'width':1366,'height':900})
        page.set_default_timeout(12000)
        errors=[]
        page.on('pageerror',lambda error:errors.append(str(error)[:180]))
        page.goto(url)
        try:
            check(page)
            assert not errors,errors[:3]
        finally:
            if errors:print(errors[:3])
            browser.close()
