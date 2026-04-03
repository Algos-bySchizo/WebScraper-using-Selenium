export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function safeFindElement(driver, selector) {
  try {
    return await driver.findElement(By.css(selector));
  } catch {
    return null;
  }
}

export async function safeFindElements(driver, selector) {
  try {
    return await driver.findElements(By.css(selector));
  } catch {
    return [];
  }
}
