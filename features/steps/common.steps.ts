import { Then } from '@cucumber/cucumber';
import { ICustomWorld } from '../../src/support/custom-world';
import { DashboardPage } from '../../src/pages/dashboard-page';
import { BASE_URL } from '../../variables';

Then('the User navigates to the Tester Testarudo Page', async function (this: ICustomWorld) {
  const home = new DashboardPage(this.page);
  await home.loadWeb(BASE_URL);
});

Then('the User can see the elements from the Site', async function (this: ICustomWorld) {
  const loginPage = new DashboardPage(this.page);
  await loginPage.userSeeElementsFromMainPage();
});

Then('the User cannot log in to the WebCargo main page', async function (this: ICustomWorld) {
  // const loginPage = new DashboardPage(this.page);
  // await loginPage.userNotSeeElementsFromMainPage();
});



