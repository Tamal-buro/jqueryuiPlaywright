const { test, expect, selectors } = require('@playwright/test');


async function selectDropDown2({ page, iframeLocator, dropdownId, optionText, assertionText }) {
  const frame = page.frameLocator(iframeLocator);
  const dropdown = frame.locator(dropdownId);
  const option = frame.locator(optionText);

  await dropdown.waitFor({ state: 'visible' });
  await dropdown.click();
  await option.waitFor({ state: 'visible' });
  await option.click();

  const selectedText = await dropdown.textContent();
  console.log(`Selected: ${selectedText}`);
  expect(selectedText).toContain(assertionText);
}

module.exports = { selectDropDown2 };