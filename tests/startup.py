"""Exercise SADIM startup while a dependent script arrives late. No real profiles."""
import asyncio
import os
import sys
from playwright.async_api import async_playwright

async def test():
    url=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8126/'
    options={}
    if os.getenv('CHROMIUM'):
        options['executable_path']=os.environ['CHROMIUM']
    if os.getenv('TEST_PROXY'):
        options['proxy']={'server':os.environ['TEST_PROXY']}
    async with async_playwright() as pw:
        browser=await pw.chromium.launch(**options)
        for deferred in ['22-day-navigation','28-jour','25-delineation']:
            page=await browser.new_page(service_workers='block',timezone_id='UTC')
            errors=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.on('console',lambda m:errors.append(m.text) if m.type=='error' and 'ReferenceError' in m.text else None)
            async def delay(route):
                # Don't let speculative preloading absorb the simulated delay.
                await page.locator('#dailyWelcomeOpen').wait_for(state='attached')
                await asyncio.sleep(0.75)
                await route.continue_()
            await page.route('**/modules/'+deferred+'.js*',delay)
            await page.goto(url,timeout=90000)
            panel=page.locator('#dailyWelcome')
            await panel.wait_for(state='visible')
            content=panel.locator('#dailyContent')
            print(deferred,(await content.inner_text())[:100],str(errors)[:180])
            assert await content.locator('.sadim-mode-today').count()==1 and not errors
            assert await content.locator('.jour-lecture').is_visible()
            toggle=content.locator('.jour-astro>summary')
            cards=content.locator('.jour-astro .sadim-aspect-mast')
            assert not await cards.first.is_visible()
            await toggle.click()
            assert await cards.first.is_visible()
            await toggle.click()
            assert not await cards.first.is_visible()
            date=panel.locator('input[type=date]')
            original=await date.input_value()
            await page.get_by_role('button',name='Next day').click()
            assert await date.input_value()!=original
            await page.locator('#dailyClose').click()
            await page.locator('#dailyWelcomeOpen').click()
            assert await content.locator('.sadim-mode-today').count()==1 and not errors
            await page.close()
        await browser.close()

asyncio.run(test())
