import { Page, expect } from '@playwright/test';
import { ErrorHandler } from '../utils/error-handler';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async loadWeb(url: string) {
    try {
      await this.page.goto(url);
    } catch (error) {
      await ErrorHandler.handleError(this.page, error, `Error loading page ${url}`);
    }
  }

  async clickOn(selector: string) {
    try {
      await this.page.locator(selector).click();
    } catch (error) {
      await ErrorHandler.handleError(this.page, error, `Error clicking on selector ${selector}`);
    }
  }

  async fillField(selector: string, value: string) {
    try {
      await this.page.locator(selector).clear();
      await this.page.locator(selector).fill(value);
    } catch (error) {
      await ErrorHandler.handleError(this.page, error, `Error filling field ${selector} with value ${value}: ${error}`);
    }
  }

  async selectOpt(selector: string, value: string) {
    try {
      await this.page.locator(selector).selectOption(value);
    } catch (error) {
      await ErrorHandler.handleError(
        this.page,
        error,
        `Error selecting option ${value} in selector ${selector}: ${error}`
      );
    }
  }

  async expectToBeVisible(selector: string) {
    try {
      await this.page.waitForLoadState('load');
      await expect(this.page.locator(selector)).toBeVisible();
    } catch (error) {
      await ErrorHandler.handleError(this.page, error, `Element ${selector} is not visible: ${error}`);
    }
  }

  async expectToBeHidden(selector: string) {
    try {
      await expect(this.page.locator(selector)).toBeHidden();
    } catch (error) {
      await ErrorHandler.handleError(this.page, error, `Element ${selector} is not hidden: ${error}`);
    }
  }

  async waitForElementToDisappear(selector: string, timeout: number = 30000) {
    try {
      await this.page.waitForSelector(selector, { state: 'detached', timeout });
    } catch (error) {
      await ErrorHandler.handleError(
        this.page,
        error,
        `Element ${selector} did not disappear within ${timeout}ms: ${error}`
      );
    }
  }

  async waitForElementToAppear(selector: string, timeout: number = 30000) {
    try {
      await this.page.waitForSelector(selector, { state: 'attached', timeout });
    } catch (error) {
      await ErrorHandler.handleError(
        this.page,
        error,
        `Element ${selector} did not disappear within ${timeout}ms: ${error}`
      );
    }
  }
}
