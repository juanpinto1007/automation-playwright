import { When, Then } from '@cucumber/cucumber';
import { ICustomWorld } from '../../src/support/custom-world';
import { LoginPage } from '../../src/pages/login-page';
import { USER_EMAIL, USER_PASSWORD } from '../../variables';

When('the User fills out the login form with valid credentials', async function (this: ICustomWorld) {
  // const loginPage = new LoginPage(this.page);
  // await loginPage.fillsCredentials(USER_EMAIL, USER_PASSWORD);
});

When('the User fills login form with email {string}', async function (this: ICustomWorld, string) {
  // const loginPage = new LoginPage(this.page);
  // await loginPage.fillsEmail(string);
});

When('the User fills login form with password {string}', async function (this: ICustomWorld, string) {
  // const loginPage = new LoginPage(this.page);
  // await loginPage.fillsPassword(string);
});

When('the User presses the Login Button', async function (this: ICustomWorld) {
  // const loginPage = new LoginPage(this.page);
  // await loginPage.clickLoginButton();
});

When('the User presses the Forgot Password Button', async function (this: ICustomWorld) {
  // const loginPage = new LoginPage(this.page);
  // await loginPage.clickForgotPasswordLink();
});

Then('the User can see the Forgot Password section', async function (this: ICustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.userCanSeeForgotPasswordPage();
});

Then('the User can see the Login Page for the WebCargo site', async function (this: ICustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.userCanSeeLoginPage();
});
