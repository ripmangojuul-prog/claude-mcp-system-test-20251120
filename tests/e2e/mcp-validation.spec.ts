import { test, expect } from '@playwright/test';

test.describe('MCP System Validation', () => {
  test('should validate GitHub integration', async ({ page }) => {
    await page.goto('https://github.com/ripmangojuul-prog/claude-mcp-system-test-20251120');
    await expect(page).toHaveTitle(/claude-mcp-system-test/);
    const readme = page.locator('article');
    await expect(readme).toContainText('MCP Docker Environment System Test');
  });

  test('should verify test artifacts exist', async ({ page }) => {
    await page.goto('https://github.com/ripmangojuul-prog/claude-mcp-system-test-20251120');
    const fileTree = page.locator('[aria-label="File Tree Navigation"]');
    await expect(fileTree).toContainText('README.md');
  });
});
