import { By } from 'selenium-webdriver';
import { scrollToElement } from './browser.js';

const BASE_URL = 'https://www.360xpertsolutions.com';

export async function scrapeProductLinks(driver) {
  
  await scrollToElement(driver, '#products');

  const anchors = await driver.findElements(By.css('#products a.group'));

  const links = [];

  for (const anchor of anchors) {
    const text = await anchor.getText();
    if (text.includes('View More')) {
      const href = await anchor.getAttribute('href');
      if (href) {
        const absoluteLink = href.startsWith('http') ? href : BASE_URL + href;
        links.push(absoluteLink);
      }
    }
  }

  return [...new Set(links)];
}

export async function scrapeProducts(driver, links) {
  const products = [];

  for (const link of links) {
    if (!link) continue;

    console.log('Opening:', link);

    try {
      await driver.get(link);

      const title = await driver.getTitle();

      let heading = '';
      try {
        const h1 = await driver.findElement(By.css('h1'));
        heading = await h1.getText();
      } catch {
      }

      products.push({ link, title, heading });

    } catch (err) {
      console.log('Failed to open link:', link, err.message);
    }
  }

  return products;
}
