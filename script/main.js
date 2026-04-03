import fs from 'fs';
import { launchBrowser, closeBrowser } from './browser.js';
import { scrapeServices } from './services.js';
import { scrapeProductLinks, scrapeProducts } from './products.js';

const BASE_URL = 'https://www.360xpertsolutions.com/';

async function main() {
  let driver;

  try {
    driver = await launchBrowser();

    await driver.get(BASE_URL);

    const services = await scrapeServices(driver);
    console.log('Services:', services);

    const productLinks = await scrapeProductLinks(driver);
    console.log('Product Links:', productLinks);

    const products = await scrapeProducts(driver, productLinks, BASE_URL);
    console.log('Products:', products);

    const results = { services, products };

    fs.writeFileSync(
      'scraped_data.json',
      JSON.stringify(results, null, 2)
    );

    console.log('✅ Done - saved to scraped_data.json');

  } catch (err) {
    console.error('Scraping failed:', err.message);
  } finally {
    if (driver) {
      await closeBrowser(driver);
    }
  }
}

main();
