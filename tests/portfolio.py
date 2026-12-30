from playwright.sync_api import sync_playwright
import pathlib,os,threading,http.server,json
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),http.server.SimpleHTTPRequestHandler)
threading.Thread(target=s.serve_forever,daemon=True).start()
base='http://127.0.0.1:%s/'%s.server_port
site=base
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME_BIN'),args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 a=b.new_page();a.set_default_timeout(15000);errs=[];a.on('pageerror',lambda e:errs.append(str(e)))
 for w in [360,1280]:
  a.set_viewport_size({'width':w,'height':810});a.goto(site)
  assert a.locator('.gallery img').count()==4
  assert a.evaluate("Array.from(document.querySelectorAll('.gallery img')).every(x=>x.complete && x.naturalWidth>0)")
  a.click('a[href="#sugar"]')
  assert a.url.endswith('#sugar')
  assert a.evaluate('document.documentElement.scrollWidth')<=w
  if os.getenv('PREVIEW'):a.screenshot(path='/tmp/gal%d.png'%w)
  for k,n in zip(['Firmware','RTL','Edge AI','Automotive','All'],[2,2,2,1,7]):
   a.click('#filters [data-key="'+k+'"]');assert a.locator('.card').count()==n
  for x,msg in zip(['16','64','256'],['103','209','1415']):
   a.select_option('#bytes',x);assert msg in a.inner_text('#result')
  a.click('#spi a');a.wait_for_selector('#mode')
  for i in range(4):
   a.select_option('#mode',str(i));assert ('rising' if i in (0,3) else 'falling') in a.inner_text('#result')
  a.fill('#byte','XX');assert 'Enter' in a.inner_text('#result')
  a.click('[data-key=can]');a.click('#many');assert 'passive' in a.inner_text('#result');a.click('#many');assert 'Bus-Off' in a.inner_text('#result')
  a.click('#reset');assert 'active' in a.inner_text('#result')
  a.click('[data-key=fault]');assert 'Resume' in a.inner_text('#result');a.select_option('#faultkind','Persistent');assert 'safe mode' in a.inner_text('#result')
  for path in a.locator('#pdfs a').evaluate_all('(els)=>els.map(e=>e.href)'):
   assert a.request.get(path).body().startswith(b'%PDF')
  print(w,'filters, labs, PDFs passed',flush=True)
 a.goto(site+'OBC6B-J-Twin.html')
 for i in ['nominal','common','isolated','majority','trip','lost']:a.select_option('#mode',i);a.click('#jump')
 a.goto(site+'Board-Explorer.html')
 for k,n in zip(['reg','mb','bridge','node'],[106,76,35,70]):
  a.click('#'+k);assert str(n) in a.inner_text('#detail')
 print('OBC6B viewers passed',flush=True)
 assert not errs,errs
 b.close()
s.shutdown()
