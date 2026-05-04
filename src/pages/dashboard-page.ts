import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base-page';
import { dashboardLocators } from '../locators/dashboard-locators';
import { getFormattedTomorrowDate } from '../utils/get-date';

export class DashboardPage extends BasePage {
  private readonly mainMenuHeader: Locator;
  private readonly originAirportInput: Locator;
  private readonly destinationAirportInput: Locator;
  private readonly iconCalendar: Locator;
  private readonly calendarInput: Locator;
  private readonly boxesOption: Locator;
  private readonly goodsType: Locator;
  private readonly goodsTypeInput: Locator;
  private readonly units: Locator;
  private readonly weight: Locator;
  private readonly searchFlightsAndRates: Locator;
  private readonly lenght: Locator;
  private readonly width: Locator;
  private readonly height: Locator;
  private readonly airlineDepartureView: Locator;
  private readonly headerSearch: Locator;
  private readonly loadingMessage: Locator;

  private base: BasePage;

  constructor(page: Page) {
    super(page);
    this.mainMenuHeader = page.locator(dashboardLocators.mainMenuHeader);
    this.originAirportInput = page.locator(dashboardLocators.originAirportInput);
    this.destinationAirportInput = page.locator(dashboardLocators.destinationAirportInput);
    this.iconCalendar = page.locator(dashboardLocators.iconCalendar);
    this.calendarInput = page.locator(dashboardLocators.calendarInput);
    this.boxesOption = page.locator(dashboardLocators.boxesOption);
    this.goodsType = page.locator(dashboardLocators.goodsType);
    this.goodsTypeInput = page.locator(dashboardLocators.goodsTypeInput);
    this.units = page.locator(dashboardLocators.units);
    this.weight = page.locator(dashboardLocators.weight);
    this.searchFlightsAndRates = page.locator(dashboardLocators.searchFlightsAndRates);
    this.lenght = page.locator(dashboardLocators.lenght);
    this.width = page.locator(dashboardLocators.width);
    this.height = page.locator(dashboardLocators.height);
    this.airlineDepartureView = page.locator(dashboardLocators.airlineDepartureView);
    this.headerSearch = page.locator(dashboardLocators.headerSearch);
    this.loadingMessage = page.locator(dashboardLocators.loadingMessage);
  }

  async userVisitPage(url: string) {
    await this.loadWeb(url);
  }

  async userSeeElementsFromMainPage() {
    //
  }

  async userNotSeeElementsFromMainPage() {
    await this.expectToBeHidden(dashboardLocators.originAirportInput);
    await this.expectToBeHidden(dashboardLocators.destinationAirportInput);
    await this.expectToBeHidden(dashboardLocators.mainMenuHeader);
  }

  async fillOriginalAirport(origin: string) {
    await this.fillField(dashboardLocators.originAirportInput, origin);
    await this.page.keyboard.press('Enter');
  }

  async fillDestinationAirport(destination: string) {
    await this.fillField(dashboardLocators.destinationAirportInput, destination);
    await this.page.keyboard.press('Enter');
  }

  async selectGoodsType(option: string) {
    await this.clickOn(dashboardLocators.goodsType);
    await this.fillField(dashboardLocators.goodsTypeInput, option);
  }

  async selectCalculatedByBoxes() {
    await this.clickOn(dashboardLocators.boxesOption);
  }

  async selectValidDate() {
    const formattedDate = getFormattedTomorrowDate();
    await this.clickOn(dashboardLocators.iconCalendar);
    await this.fillField(dashboardLocators.calendarInput, formattedDate);
  }

  async selectsUnits(units: string) {
    await this.fillField(dashboardLocators.units, units);
  }

  async selectsWeight(weight: string) {
    await this.fillField(dashboardLocators.weight, weight);
  }

  async selectsDimensions(lenght: string, widht: string, height: string) {
    await this.fillField(dashboardLocators.lenght, lenght);
    await this.fillField(dashboardLocators.width, widht);
    await this.fillField(dashboardLocators.height, height);
  }

  async searchFlightsAndRate() {
    await this.clickOn(dashboardLocators.searchFlightsAndRates);
  }

  async userSeeAirlineDepartureView() {
    await this.waitForElementToDisappear(dashboardLocators.loadingMessage);
    await this.waitForElementToAppear(dashboardLocators.airlineDepartureView);
    await this.expectToBeVisible(dashboardLocators.airlineDepartureView);
  }

  async seeCheckOutButton() {
    const button = this.page.locator('//*[@data-cy="selectYourchoiceButton-0"]');
    expect(button).toBeVisible();
  }

  async userClicksOnSelectButton() {
    await this.page.locator('//*[@data-cy="selectYourchoiceButton-0"]').click();
  }

  async searchInHeader(query: string) {
    await this.fillField(dashboardLocators.headerSearch, query);
    await this.page.keyboard.press('Enter');
  }

  async userSeeDetailsFromBooking() {
    await this.expectToBeVisible(dashboardLocators.itineraryTitle);
    await this.expectToBeVisible(dashboardLocators.amount);
  }

  async trackvalueOnSearchBox() {
    await this.page.fill("//input[@id='search']", "Manu")
    await this.page.click("button/[@id='send']")
  }

  async expectNameOntable() {
    await this.expectToBeVisible("//td[text()='Manu']")
  }

}
