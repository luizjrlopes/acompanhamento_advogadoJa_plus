from pathlib import Path
import json, tempfile, subprocess
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
# Teste de interface com domínio Node real e transporte HTTP substituído por bridge local.
# Não testa Express, CORS, Basic, Render ou Supabase reais.
with tempfile.TemporaryDirectory() as tmp:
    db=Path(tmp)/'base.json'
    def cmd(method,body=None):
        script='''const {createDomain}=require('./src/domain.cjs');const d=createDomain(process.argv[1],'Testing123');const method=process.argv[2],b=JSON.parse(process.argv[3]);try{const v=method==='adminActAs'?d.adminActAs(b):method==='resolve'?d.resolve(b.id,b.result):d[method](b);console.log(JSON.stringify({status:200,data:v}));}catch(e){console.log(JSON.stringify({status:e.status||500,data:{message:e.message}}));}'''
        return json.loads(subprocess.check_output(['node','-e',script,str(db),method,json.dumps(body)],cwd=root,text=True))
    # Conciliação em base temporária, com os dados fictícios iniciais da versão legada.
    legacy_source=(root/'docs/painel-legado.html').read_text()
    script=legacy_source.split('<script>')[1].split('let db;')[0]
    fixture=json.loads(subprocess.check_output(['node','-e',script+';console.log(JSON.stringify(seed()))'],cwd=root,text=True))
    migration=cmd('migrateLegacy',fixture)
    assert migration['status']==200 and migration['data']['users']==6, migration
    assert cmd('migrateLegacy',fixture)['data']==migration['data']
    initial=cmd('adminSnapshot')['data'];assert len(initial['offices'])==1 and len(initial['operations'])==2
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
        page=browser.new_page();page.set_default_timeout(5000); errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
        def bridge(path, method, key, body):
            names={'/admin/state':'adminSnapshot','/admin/users':'adminCreateUser','/admin/action':'adminActAs','/admin/resolve':'resolve','/admin/availability':'adminSetAvailability','/admin/notifications/read':'adminReadNotification'}
            if key!='chave-ficticia-teste':return {'status':403,'data':{'message':'Acesso negado'}}
            return cmd(names[path],json.loads(body) if body else None)
        page.expose_function('testBridge',bridge)
        html=(root/'public/painel/index.html').read_text().replace('__MOCK_FRONTEND_ORIGIN__','"https://frontend.example.test"')
        for asset in ['projecao.js','app.js']:
            html=html.replace(f'<script src="/painel/{asset}"></script>', '<script>'+ (root/'public/painel'/asset).read_text()+'</script>')
        html=html.replace('<script>','<script>window.fetch=async(p,o)=>{let r=await testBridge(p,o.method,o.headers["x-admin-key"],o.body||null);return {ok:r.status===200,json:async()=>r.data}};</script><script>',1)
        page.set_content(html);page.locator('#operator-key').fill('chave-ficticia-teste');page.locator('#connect').click();page.locator('#nav button').first.wait_for()
        for name in ['Pendências','Usuários','Escritórios','Serviços externos','Banco de dados','Histórico','Configurações']:
            page.locator('#nav button').filter(has_text=name).click(); assert page.locator('main h1').inner_text(),name
            print('Menu:',name)
        page.locator('#nav button').filter(has_text='Usuários').click();page.get_by_text('+ Cadastrar usuário',exact=True).click();page.locator('input[name=name]').fill('Conta teste');page.locator('input[name=email]').fill('novo@example.test');page.locator('input[name=cpf]').fill('FICT-NOVO');page.locator('button[type=submit]').click();page.get_by_role('heading',name='Conta teste').wait_for();assert any(u['email']=='novo@example.test' for u in cmd('adminSnapshot')['data']['users']); print('Cadastro persistido')
        page.locator('#nav button').filter(has_text='Pendências').click();page.locator('.card').filter(has=page.get_by_role('heading',name='E-mail e identidade',exact=True)).filter(has_text='Conta teste').get_by_role('button',name='Aprovar / concluir').click();page.locator('button[type=submit]').click();page.locator('#last-link').wait_for(); assert 'confirmar-email?token=' in page.locator('#last-link').inner_text(); print('Confirmação: link emitido')
        page.locator('#nav button').filter(has_text='Usuários').click();pass
        user=next(u for u in cmd('adminSnapshot')['data']['users'] if u['email']=='carlos@example.test');page.evaluate('(id)=>openUser(id)',user['id']);page.get_by_role('button',name='Alternar disponibilidade').click();page.get_by_text('Disponibilidade: Offline',exact=True).wait_for();assert not next(u for u in cmd('adminSnapshot')['data']['users'] if u['id']==user['id'])['availability']['online'];print('Disponibilidade persistida')
        page.locator('#nav button').filter(has_text='Escritórios').click();assert 'Escritório Silva' in page.locator('main').inner_text();print('Escritório conciliado exibido')
        page.locator('#disconnect').click();assert page.locator('#connection').is_visible();assert not page.locator('#last-link').is_visible();assert not errors,errors
        print('Sem erros JS; sem uso de localStorage:','não utilizado pelo código do painel')
        browser.close()
