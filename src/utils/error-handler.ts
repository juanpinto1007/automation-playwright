import { Page, Request } from '@playwright/test';

export class ErrorHandler {
  static async handleError(page: Page, error: Error, actionDescription: string): Promise<void> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const screenshotPath = `./reports/screenshot-${timestamp}.jpg`;
    await page.screenshot({ path: screenshotPath });
    const requests: Request[] = [];
    page.on('request', (request) => {
      requests.push(request);
    });
    await page.waitForTimeout(1000);
    requests.forEach((request) => {
      console.log(`Request: ${request.method()} ${request.url()}`);
    });

    throw new Error(`${actionDescription}: ${error.message}`);
  }
}
