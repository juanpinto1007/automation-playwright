import { Locator, Page } from '@playwright/test';
import { BasePage } from './base-page';
import { loginLocators } from '../locators/login-locators';

export class LoginPage extends BasePage {
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly forgotPasswordLink: Locator;
  private readonly loginSection: Locator;
  private readonly forgotPasswordInput: Locator;
  private readonly forgotPasswordSection: Locator;
  private base: BasePage;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator(loginLocators.emailInput);
    this.passwordInput = page.locator(loginLocators.passwordInput);
    this.loginButton = page.locator(loginLocators.loginButton);
    this.forgotPasswordLink = page.locator(loginLocators.forgotPasswordLink);
    this.loginSection = page.locator(loginLocators.loginSection);
    this.forgotPasswordInput = page.locator(loginLocators.forgotPasswordInput);
    this.forgotPasswordSection = page.locator(loginLocators.forgotPasswordSection);
  }

  async fillsEmail(email: string) {
    await this.fillField(loginLocators.emailInput, email);
  }

  async fillsPassword(password: string) {
    await this.fillField(loginLocators.passwordInput, password);
  }

  async fillsCredentials(email: string, password: string) {
    await this.fillsEmail(email);
    await this.fillsPassword(password);
  }

  async clickLoginButton() {
    await this.clickOn(loginLocators.loginButton);
  }

  async clickForgotPasswordLink() {
    await this.clickOn(loginLocators.forgotPasswordLink);
  }

  async userCanSeeLoginPage() {
    await this.expectToBeVisible(loginLocators.loginSection);
    await this.expectToBeVisible(loginLocators.forgotPasswordLink);
  }

  async userCanSeeForgotPasswordPage() {
    await this.expectToBeVisible(loginLocators.forgotPasswordInput);
    await this.expectToBeVisible(loginLocators.forgotPasswordSection);
  }
}
