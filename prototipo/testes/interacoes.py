from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,os,shutil
root=Path(__file__).resolve().parents[1]
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ.get('CHROMIUM') or shutil.which('chromium') or None,headless=True,args=['--no-sandbox','--allow-file-access-from-files']);p=b.new_page(viewport={'width':1440,'height':900});errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(sys.argv[1]) if len(sys.argv)>1 else p.set_content((root/'dist/Visualizador_Autocontido.html').read_text(),wait_until='load');p.wait_for_function('window.VisualizadorEstado && !document.getElementById("loading").hidden===false');p.wait_for_timeout(250)
 def snap():return p.evaluate('VisualizadorEstado.snapshot()')
 def go(id,st=None,journey=None):
  p.locator('[data-panel="catalog"]').click();p.locator('#search').fill(id)
  group=f'[data-journey="{journey}"]' if journey else ''
  p.locator(f'#navTree {group} button[data-page="{id}"]').first.click();p.wait_for_timeout(160)
  if st is not None:
   p.locator('[data-panel="states"]').click();p.locator('#stateSelect').select_option(str(st));p.locator('#applyTools').click();p.wait_for_timeout(150)
  print('go',id,st,snap()['pageRef'],snap()['stateRef'])
 def shared(id,v):
  p.locator('[data-panel="states"]').click();p.locator('#'+id).select_option(v);p.locator('#applyTools').click();p.wait_for_timeout(180)
 f=p.frame_locator('#appFrame')
 def menu():f.get_by_role('button',name='Abrir menu',exact=True).first.click(timeout=3000);f.get_by_role('button',name='Fechar menu',exact=True).first.wait_for(state='visible',timeout=3000)
 def close():f.get_by_role('button',name='Fechar menu',exact=True).first.press('Escape',timeout=3000);f.get_by_role('button',name='Fechar menu',exact=True).first.wait_for(state='hidden',timeout=3000)
 go('client_home');menu(); print('menu local',snap()['local']);close();menu(); f.locator('[data-node-ref="menu_to_client_requests"]').click();p.wait_for_timeout(180);assert snap()['pageRef']=='client_requests';print('dest',snap()['pageRef']); menu();close()
 go('lawyer_home',2,'J06');menu();print('pending',f.locator('[data-node-ref="menu_to_lawyer_validacao_da_oab"]').count(),f.locator('[data-node-ref="menu_to_lawyer_atendimentos"]').count());close();go('lawyer_meu_perfil');menu();assert snap()['session']['oab']=='pending';print('pending 2',snap()['session']['oab']);close();go('lawyer_home',0,'J07');assert snap()['session']['oab']=='valid';shared('onlineSelect','true');menu();f.locator('[data-node-ref="menu_availability"]').click();p.wait_for_timeout(220);assert not snap()['session']['online'];print('availability',snap()['session']['online']);go('lawyer_home',journey='J07');assert snap()['stateRef']==1;print('offline state',snap()['stateRef']);go('student_home',journey='J11');shared('studentSelect','active');go('client_home');assert snap()['stateRef']==4;print('client plan',snap()['stateRef']);menu();f.locator('[data-node-ref="menu_to_student_home"]').click();p.wait_for_timeout(160);assert snap()['stateRef']==2 and snap()['session']['studentPlan']=='active';print('student',snap()['stateRef'],snap()['session']['studentPlan']);go('contact_confirm');menu();close();f.get_by_role('button',name='Notificações',exact=True).first.click();p.wait_for_timeout(200);print('notifs',snap()['pageRef'],snap()['stateRef']);f.get_by_role('button',name='Marcar como lida').first.click(timeout=3000);p.wait_for_timeout(200);assert sum(x['unread'] for x in snap()['session']['notifications'])==1;print('unread',sum(x['unread'] for x in snap()['session']['notifications']));f.get_by_role('button',name='Abrir notificação').first.click(timeout=3000);p.wait_for_timeout(200);assert snap()['pageRef']=='client_requests' and snap()['entityRef']=='AJ-1038';print('notification dest',snap()['pageRef'],snap()['entityRef']);assert not errors,errors;b.close()
