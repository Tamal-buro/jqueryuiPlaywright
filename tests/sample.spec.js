const { test } = require('@playwright/test');
const { selectDropDown2 } = require('../support/commands.js');
const dropdowns = require('../selectorhub/dropdownSelectors.js');

test('jQuery UI dropdown tests', async ({ page }) => {
  await page.goto("https://jqueryui.com/selectmenu/");

  for (const key of Object.keys(dropdowns)) {
    await selectDropDown2({
      page,
      iframeLocator: '.demo-frame',
      ...dropdowns[key]
    });
  }
});