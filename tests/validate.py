"""Cross-check SADIM in a disposable browser. No real profiles or credentials."""
import datetime as dt
import json
import os
import random
import sys
from pathlib import Path

import swisseph as swe
from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8126/'
rng = random.Random(2412)
cases = []
for n in range(72):
    t = dt.datetime(1900,1,1) + dt.timedelta(minutes=rng.randrange(105190000))
    cases.append(dict(date=t.date().isoformat(), time=t.strftime('%H:%M'), zone='UTC',
                      lat=rng.uniform(-61,61), lon=rng.uniform(-179,179),
                      name='Simulation', id='x', city='Test'))
flags = swe.FLG_MOSEPH | swe.FLG_SPEED
angles = [0,180,90,120,60,150]
def delta(a,b):
    return abs((a-b+180)%360-180)

def calc(t,i):
    return swe.calc_ut(t/86400000+2440587.5,i,flags)[0]

with sync_playwright() as pw:
    options = {}
    if os.getenv('CHROMIUM'):
        options['executable_path']=os.environ['CHROMIUM']
    if os.getenv('TEST_PROXY'):
        options['proxy']={'server':os.environ['TEST_PROXY']}
    browser = pw.chromium.launch(**options)
    page = browser.new_page(timezone_id='UTC')
    errors = []
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(URL)
    print('Version',page.locator('footer').last.text_content(),swe.version)
    script = Path(__file__).with_name('audit.js').read_text()
    rows = []
    for i in range(0,len(cases),6):
        rows += page.evaluate(script,dict(cases=cases[i:i+6],index=i))
    assert not errors,errors
    browser.close()

longitudes, asc, speeds, events, contacts, states = [],[],[],[],[],[]
readings = set()
count = 0
for q,row in zip(cases,rows):
    t = row['t']
    u = [calc(t,i) for i in range(10)]
    longitudes.extend(delta(v,w[0])*3600 for v,w in zip(row['v'],u))
    speeds.extend(abs(v-w[3]) for v,w in zip(row['speed'],u))
    expected_asc = swe.houses(t/86400000+2440587.5,q['lat'],q['lon'],b'W')[1][0]
    asc.append(delta(row['asc'],expected_asc)*3600)
    assert row['houses']==[(int(p[0]/30)-int(expected_asc/30))%12+1 for p in u]
    expected={(i,j,k) for i in range(10) for j in range(i+1,10)
              for k,angle in enumerate(angles) if abs(delta(u[i][0],u[j][0])-angle)<=5}
    assert expected=={(x['i'],x['j'],x['k']) for x in row['edges']},q
    for x in row['edges']:
        a,b=x['a'],x['b']
        phi=(u[a][0]-u[b][0])%360
        assert delta(phi,x['phase'])<.001
        offset=((phi-angles[x['k']]*(1 if phi<=180 else -1)+180)%360)-180
        speed=u[a][3]-u[b][3]
        if abs(speed)>.001 and abs(offset)>.001:
            states.append(x['state']==('appliquant' if speed*offset<0 else 'séparant'))
        for j,when in enumerate(x['times']):
            if when is None: continue
            assert (when-t)*(-1 if j==0 else 1)>0
            contacts.append(3600*delta(calc(when,a)[0],calc(when,b)[0]))
    for a,b,k,when,fixed in row['exact']:
        events.append(3600*abs(delta(calc(when,a)[0],calc(t if fixed else when,b)[0])-angles[k]))
    readings.add(row['intro'])
    count+=row['daily']
print('Profiles / distinct readings',len(rows),len(readings))
print('Distinct short daily readings',len({r['brief'] for r in rows}))
print('Longitudes / mean / max arcsec',len(longitudes),sum(longitudes)/len(longitudes),max(longitudes))
print('Asc max arcsec / speed max deg per day',max(asc),max(speeds))
print('Aspects / motion checks / errors',sum(len(r['edges']) for r in rows),len(states),states.count(False))
print('Conjunctions / max residual arcsec',len(contacts),max(contacts))
print('Exact passages / max residual arcsec',len(events),max(events))
print('Daily texts',count)
assert len(rows)==len(readings)==72 and all(states)
assert max(asc)<1 and max(longitudes)<2 and max(speeds)<.002
assert max(events)<3 and max(contacts)<3
if os.getenv('AUDIT_JSON'):
    Path(os.environ['AUDIT_JSON']).write_text(json.dumps(rows,ensure_ascii=False))
