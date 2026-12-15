# Re-takes the "After" screenshots for the Before vs After page (W15) from the running app.
# Needs: pip install playwright pillow, then: playwright install chromium
import asyncio
from playwright.async_api import async_playwright
from PIL import Image
BASE="http://localhost:4173"; OUT="public/compare/after"  # run from the project root while "npm run preview" serves on port 4173
async def shot(pg,name,clip=None):
    await pg.wait_for_timeout(400)
    await pg.screenshot(path=f"/tmp/{name}.png", clip=clip)
    Image.open(f"/tmp/{name}.png").convert("RGB").save(f"{OUT}/{name}.jpg", quality=82, optimize=False, progressive=True)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1280,"height":800})
        await pg.goto(BASE+"/students"); await pg.evaluate("localStorage.clear(); sessionStorage.clear()"); await pg.reload(); await pg.wait_for_selector("text=Ahmed")
        await shot(pg,"u1")
        await pg.goto(BASE+"/create?student=ahmed"); await pg.wait_for_selector("select")
        await pg.click("button:has-text('Express own requests and needs')"); await shot(pg,"u2")
        await pg.click("text=Next: describe scenes"); await pg.click("button:has-text('School canteen, lunch time')"); await pg.click("button:has-text('Generate')")
        await pg.wait_for_timeout(1700); await pg.screenshot(path="/tmp/u3.png"); Image.open("/tmp/u3.png").convert("RGB").save(f"{OUT}/u3.jpg",quality=82,progressive=True)
        await pg.wait_for_url("**/create/script", timeout=15000); await pg.click("button:has-text('Scene 2')"); await shot(pg,"u4")
        await pg.goto(BASE+"/session/demo-ahmed-canteen"); await pg.wait_for_selector("input[name=practice-mode]:checked", state="attached"); await shot(pg,"u5")
        await pg.click("button:has-text('Start Dialogue')"); await pg.wait_for_selector("text=Scene 1 of 4")
        await pg.click("button:has-text('Next line')"); await shot(pg,"u6")
        await pg.click("button:has-text('Next scene')"); await pg.click("button:has-text('Next line')"); await shot(pg,"u7")
        await shot(pg,"u8",clip={"x":0,"y":0,"width":1280,"height":400})
        await pg.click("button:has-text('I need a break')"); await shot(pg,"u9"); await pg.click("button:has-text(\"I'm ready\")")
        await pg.click("button:has-text('Exit session')"); await pg.click("dialog >> button:has-text('End session')"); await pg.wait_for_url("**/students")
        await pg.goto(BASE+"/session/demo-ahmed-canteen"); await pg.wait_for_selector("input[name=practice-mode]:checked", state="attached")
        await pg.click("label:has-text('Exploration')"); await pg.click("button:has-text('Start Exploration')"); await pg.wait_for_selector("text=Scene 1 of 4")
        await pg.click("button:has-text('Show hint')"); await pg.click("button:has-text('Show hint')"); await shot(pg,"u10")
        for i in range(4):
            btn=pg.locator("section[aria-label='Comfort Bar'] button").last
            if (await btn.inner_text()).strip()=="Finish": break
            await btn.click()
        await pg.click("button:has-text('Finish')"); await pg.wait_for_selector("text=How did you feel?"); await shot(pg,"gap1")
        await pg.click("button:has-text('Skip')"); await pg.wait_for_selector("text=Well done"); await pg.click("button:has-text('Finish')"); await pg.wait_for_url("**/students")
        await pg.goto(BASE+"/students/ahmed"); await pg.wait_for_selector("text=Comfort Profile"); await pg.wait_for_timeout(3800); await shot(pg,"gap2")
        await b.close()
asyncio.run(main())
