import { Given, When, Then } from '@cucumber/cucumber';
import { ICustomWorld } from '../../src/support/custom-world';
import { DashboardPage } from '../../src/pages/dashboard-page';
import { CardPage } from '../../src/pages/card-page';

Given('the User fills {string} in the Original Airpot', async function (this: ICustomWorld, string) {
  // const dashboardPage = new DashboardPage(this.page);
  // await dashboardPage.fillOriginalAirport(string);
});

Given('the User fills {string} in the Destination Airport', async function (this: ICustomWorld, string) {
  // const dashboardPage = new DashboardPage(this.page);
  // await dashboardPage.fillDestinationAirport(string);
});

Given('the User selects {string} in Goods Type', async function (this: ICustomWorld, string) {
  // const dashboardPage = new DashboardPage(this.page);
  // await dashboardPage.selectGoodsType(string);
});

Given('the User selects a valid date in Calendar', async function (this: ICustomWorld) {
  // const dashboardPage = new DashboardPage(this.page);
  // await dashboardPage.selectValidDate();
});

Given('the User selects calculated by Boxes', async function (this: ICustomWorld) {
  // const dashboardPage = new DashboardPage(this.page);
  // await dashboardPage.selectCalculatedByBoxes();
});

When('the User fills {string} in Units', async function (this: ICustomWorld, string) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.selectsUnits(string);
});

When('the User fills {string} kgs in Weight', async function (this: ICustomWorld, string) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.selectsWeight(string);
});

When(
  'the User fills {string},{string},{string} in Dimensions',
  async function (this: ICustomWorld, lenght: string, widht: string, height: string) {
    const dashboardPage = new DashboardPage(this.page);
    await dashboardPage.selectsDimensions(lenght, widht, height);
  }
);

When('the User press Search flights and rates Button', async function (this: ICustomWorld) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.searchFlightsAndRate();
});

Then('the User can see the Airline Departure View', async function (this: ICustomWorld) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.userSeeAirlineDepartureView();
});

Then('the User cannot successfully log in to the WebCargo site', async function (this: ICustomWorld) {
  const loginPage = new DashboardPage(this.page);
  await loginPage.userNotSeeElementsFromMainPage();
});

Then('the User checks Departure And Arribal Airport', async function (this: ICustomWorld) {
  const dashboardPage = new CardPage(this.page);
  await dashboardPage.userChecksDepartureAndArrivalAirport();
});

Then('the User checks the price {string}', async function (this: ICustomWorld, string) {
  const dashboardPage = new CardPage(this.page);
  await dashboardPage.userChecksPrice(string);
});

Then('the User selects one Rate', async function (this: ICustomWorld) {
  const dashboardPage = new CardPage(this.page);
  await dashboardPage.userSelectOneSlot();
});

Then('the User checks the transit Time {string}', async function (this: ICustomWorld, string) {
  const dashboardPage = new CardPage(this.page);
  await dashboardPage.userChecksTransitTime(string);
});

Then('the User checks {string} on relation price/weight', async function (this: ICustomWorld, string) {
  const dashboardPage = new CardPage(this.page);
  await dashboardPage.userChecksKlgrs(string);
});

Then('the User can see the checkout Button', async function (this: ICustomWorld) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.seeCheckOutButton();
});

Then('the User can goes to checkout the selection', async function (this: ICustomWorld) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.userClicksOnSelectButton();
});

Then('the User can see the details from pending Booking', async function (this: ICustomWorld) {
  const dashboardPage = new DashboardPage(this.page);
  await dashboardPage.userSeeDetailsFromBooking();
});
