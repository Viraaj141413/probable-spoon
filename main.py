import asyncio
from playwright.async_api import async_playwright
from dotenv import load_dotenv
import os

load_dotenv()

async def run():
    try:
        async with async_playwright() as p:
            browser = await p.chromium.launch(
                headless=True,
                args=['--no-sandbox', '--disable-setuid-sandbox']
            )
            
            proxy_config = None
            proxy_env = os.getenv("PROXY")
            if proxy_env and "user:pass@ip:port" not in proxy_env:
                proxy_config = {"server": proxy_env}
            
            context = await browser.new_context(
                proxy=proxy_config,
                user_agent='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            )
            page = await context.new_page()

            print("[INFO] Navigating to YouTube...")
            await page.goto("https://youtube.com", wait_until='domcontentloaded')
            await page.wait_for_timeout(2000)

            print("[INFO] Searching for video...")
            search_selector = 'input[name="search_query"], input#search, input[placeholder*="Search"]'
            await page.wait_for_selector(search_selector, timeout=10000)
            await page.click(search_selector)
            await page.fill(search_selector, "lofi hip hop radio")
            await page.keyboard.press("Enter")
            
            print("[INFO] Waiting for search results...")
            await page.wait_for_timeout(5000)

            print("[INFO] Clicking on first video...")
            video_selector = "ytd-video-renderer a#thumbnail, a#video-title"
            await page.wait_for_selector(video_selector, timeout=10000)
            await page.click(video_selector, force=True)
            
            print("[INFO] Playing video for 15 seconds...")
            await page.wait_for_timeout(15000)
            
            print("[INFO] Automation completed successfully!")
            await browser.close()
    except Exception as error:
        print(f"[ERROR] {str(error)}")
        exit(1)

asyncio.run(run())
