import { By } from 'selenium-webdriver';
import { scrollToElement } from './browser.js';

export async function scrapeServices(driver) {

  // Wait for page to load and try common service section selectors
  await driver.sleep(1000);

  const selectors = ['#services', '.services', '[data-section="services"]', '.service-section'];
  let found = false;

  for (const selector of selectors) {
    try {
      await scrollToElement(driver, selector);
      found = true;
      break;
    } catch {
      continue;
    }
  }

  if (!found) {
    // Fallback: look for any section with "service" in text
    const pageSource = await driver.getPageSource();
    console.log('Could not find #services - page may have changed');
    return [];
  }

  const serviceDivs = await driver.findElements(By.css('#services div'));

  const services = [];

  for (const div of serviceDivs) {
    try {
      const titleEl = await div.findElement(By.css('h3'));
      const descEl = await div.findElement(By.css('p'));

      if (titleEl && descEl) {
        const title = (await titleEl.getText()).trim();
        const description = (await descEl.getText()).trim();

        if (title && description) {
          services.push({ title, description });
        }
      }
    } catch {
      continue;
    }
  }

  const seen = new Set();
  return services.filter(s => {
    const key = s.title + s.description;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
