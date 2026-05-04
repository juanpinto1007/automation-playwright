import { expect, Page } from '@playwright/test';
import { BasePage } from './base-page';
import { cardLocators } from '../locators/cards-locators';

export class CardPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get departureAirport() {
    return this.page.locator('.styles_airport__3-3X5').nth(0);
  }

  get arrivalAirport() {
    return this.page.locator('.styles_airport__3-3X5').nth(1);
  }

  get transitTime() {
    return this.page.locator('[data-cy=transitTimeDay4MD] span');
  }

  get totalPrice() {
    return this.page.locator('[data-cy=card3-0totalPrice]');
  }

  get pricePerKilo() {
    return this.page.locator('[data-cy=card3-0pricePerKilo]');
  }

  async getDepartureAirportText() {
    return await this.departureAirport.innerText();
  }

  async getArrivalAirportText() {
    return await this.arrivalAirport.innerText();
  }

  async getTransitTimeText() {
    return await this.transitTime.innerText();
  }

  async getTotalPriceText() {
    return await this.totalPrice.innerText();
  }

  async getPricePerKiloText() {
    return await this.pricePerKilo.innerText();
  }

  async userChecksDepartureAndArrivalAirport() {
    const departure = await this.getDepartureAirportText();
    const arrival = await this.getArrivalAirportText();
    await expect(departure).toBe('BCN');
    await expect(arrival).toBe('BKK');
  }

  async userChecksPrice(price: string) {
    const totalPrice = await this.getTotalPriceText();
    expect(totalPrice.trim()).toBe(price);
  }

  async userSelectOneSlot() {
    await this.page.locator(cardLocators.cardSlot).click();
  }

  async userChecksKlgrs(kg: string) {
    const pricePerKilo = await this.getPricePerKiloText();
    expect(pricePerKilo.trim()).toBe(kg);
  }

  async userChecksTransitTime(time: string) {
    const transitTime = await this.getTransitTimeText();
    expect(transitTime).toBe(time);
  }
}
