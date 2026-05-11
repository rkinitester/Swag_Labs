import { test, expect, chromium } from '@playwright/test';

test('Amazon.in search and add plant to cart', async ({ page, context }) => {
  // Add stealth measures to bypass bot detection
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', {
      get: () => false,
    });
  });

  // Go to Amazon.in with longer timeout for page load
  await page.goto('https://www.amazon.in', { waitUntil: 'domcontentloaded', timeout: 60000 });
  
  // Wait additional time for dynamic content to load
  await page.waitForTimeout(4000);

  // Check if "Continue Shopping" button is present and click it
  const continueButton = page.locator('button:has-text("Continue Shopping"), a:has-text("Continue Shopping")').first();
  if (await continueButton.count() > 0) {
    console.log('Found "Continue Shopping" button, clicking it...');
    await continueButton.click();
    await page.waitForTimeout(3000);
  }

  // Wait for search box to be visible and clickable with longer timeout
  const searchBox = page.locator('#twotabsearchtextbox');
  await searchBox.waitFor({ state: 'visible', timeout: 20000 });
  
  // Add slight delay before filling
  await page.waitForTimeout(500);
  await searchBox.fill('Plant');
  
  // Click the search button
  const searchButton = page.locator('#nav-search-submit-button');
  await searchButton.waitFor({ state: 'visible', timeout: 10000 });
  await searchButton.click();

  // Wait for search results to appear with longer timeout
  await page.locator('div[data-component-type="s-search-result"]').first().waitFor({ state: 'visible', timeout: 20000 });
  await page.waitForTimeout(2000);

  // Find the first product link and get its href
  const firstProductLink = page.locator('div[data-component-type="s-search-result"]').first().locator('a').first();
  const href = await firstProductLink.getAttribute('href');
  
  if (href) {
    // Navigate directly to the product page using the href
    const absoluteUrl = href.startsWith('http') ? href : 'https://www.amazon.in' + href;
    await page.goto(absoluteUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(3000);
  } else {
    // Fallback: click the link if href not found
    await firstProductLink.click();
    await page.waitForTimeout(5000);
  }

  // Wait for the product page to load
  await page.waitForTimeout(2000);

  // Now try to find the Add to Cart button on the product page
  let addToCartButton = null;
  
  // Try the most common ID
  let button = page.locator('#add-to-cart-button');
  if (await button.count() > 0) {
    await button.waitFor({ state: 'visible', timeout: 10000 });
    addToCartButton = button;
  } else {
    // Try button with "Add to Cart" text
    button = page.locator('button:has-text("Add to Cart")').first();
    if (await button.count() > 0) {
      await button.waitFor({ state: 'visible', timeout: 10000 });
      addToCartButton = button;
    }
  }

  // If we found a button, click it
  if (addToCartButton) {
    await addToCartButton.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await addToCartButton.click();
    
    // Wait for confirmation
    await page.waitForTimeout(3000);
    console.log('✓ Successfully clicked Add to Cart button');

    // Navigate to the cart to verify the product is present
    await page.goto('https://www.amazon.in/gp/cart/view.html', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(3000);

    // Check if the product is present in the cart using correct selector
    const cartItems = page.locator('div.sc-list-item, div[data-a-expander-name="cartItem"]');
    const itemCount = await cartItems.count();
    
    console.log(`Total items in cart: ${itemCount}`);
    
    if (itemCount > 0) {
      console.log('✓ Product successfully added to cart - verified in cart page');
      expect(itemCount).toBeGreaterThan(0);
    } else {
      throw new Error('Product not found in the cart');
    }
  } else {
    throw new Error('Add to Cart button not found on the product page');
  }
});
