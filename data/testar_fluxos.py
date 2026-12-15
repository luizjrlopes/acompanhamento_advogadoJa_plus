from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/'controle'
chrome=r'C:\Program Files\Google\Chrome\Application\chrome.exe'
def capture_errors(page):
 errors=[]
 page.on('pageerror',lambda err:errors.append(str(err)[:140]))
 page.set_default_timeout(14000)
 return errors
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=chrome,headless=True)
 ctx=browser.new_context(offline=True,viewport={'width':1420,'height':960})

 page=ctx.new_page();errors=capture_errors(page)
 page.goto((root.parent/'prototipo/dist/Visualizador_Autocontido.html').as_uri())
 page.wait_for_function("document.querySelector('#sourcebar').textContent.includes('splash')")
 page.click('[data-panel=catalog]')
 page.wait_for_function("document.querySelectorAll('#navTree [data-page]').length>0")
 assert page.locator('[data-page="support_tickets"],[data-page="ticket_detail"]').count()==0
 frame=page.frame_locator('#appFrame')
 def openpage(k):
  if not page.locator('#toolDialog').evaluate('e=>e.open'):
   page.click('[data-panel=catalog]')
  page.locator('#search').fill(k)
  page.locator('#navTree [data-page="'+k+'"]').first.click()
  waitpage(k)
 def waitpage(k):
  page.wait_for_function("k=>document.querySelector('#sourcebar').textContent.startsWith(k+' ·')",arg=k,timeout=5000)
  page.wait_for_function("document.querySelector('#count').textContent.includes('controles')")
 def click(k):
  frame.locator('[data-node-ref="'+k+'"]').first.evaluate('e=>e.click()')
 try:
  openpage('identification');click('data_continue');waitpage('registration_review')
  assert not frame.locator('[data-node-ref="review_legal"]').count()
  print('Cadastro sem aceites OK',flush=True)
  for role,k,btn in [('client','client_contact_preferences','salvar_preferencias_s0_1_0_1_3_0'),('lawyer','lawyer_review','v0_cap_61')]:
   openpage(k);click(btn);waitpage('consents')
   assert not frame.locator('[data-node-ref="n26"]').is_checked()
   click('n33')
   assert 'Aceite' in page.locator('#previewStatus').text_content()
   click('n15');waitpage('registration_legal_document')
   assert ('stateRef '+('1' if role=='client' else '2')) in page.locator('#sourcebar').text_content()
   click('legal_accept');waitpage('consents')
   assert frame.locator('[data-node-ref="n26"]').is_checked()
   assert not frame.locator('[data-node-ref="privacy_check"]').is_checked()
   click('n33')
   assert 'Aceite' in page.locator('#previewStatus').text_content()
   click('n20');waitpage('registration_legal_document')
   assert ('stateRef '+('0' if role=='client' else '3')) in page.locator('#sourcebar').text_content()
   click('legal_accept');waitpage('consents')
   assert frame.locator('[data-node-ref="privacy_check"]').is_checked()
   click('n33');waitpage(role+'_onboarding_complete')
   print(role,'OK',flush=True)
  for menu,btn in [('client_support','contact'),('law_support','v0_cap_10')]:
   openpage(menu);click(btn);waitpage('support_contact')
   frame.locator('select').first.select_option(index=1)
   frame.locator('textarea').first.fill('Mensagem de teste')
   click('send');waitpage('ticket_sent')
   receipt=frame.locator('body').inner_text()
   assert 'SUP-' in receipt and 'e-mail' in receipt,receipt[:200]
   print(menu,'OK',flush=True)
  assert not errors,errors[:3]
 except Exception:
  print('erros',errors[:2],page.locator('#sourcebar').text_content()[:120],page.locator('#previewStatus').text_content()[:140],page.locator('#count').text_content(),page.locator('#modal').evaluate('e=>e.open'),flush=True)
  print(frame.locator('body').inner_text()[-180:],flush=True)
  raise SystemExit(1)
 browser.close()