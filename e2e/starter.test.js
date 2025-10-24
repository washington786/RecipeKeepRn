/* eslint-disable prettier/prettier */
import { device, waitFor, element, by } from 'detox';

describe('Authentication Flow', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should login and navigate to home screen', async () => {
    //present auth screen
    await waitFor(element(by.id('auth-screen'))).toBeVisible().withTimeout(5000);

    // enter email and password
    await element(by.id('email-input')).replaceText('test@example.com');
    await element(by.id('password-input')).replaceText('password123');

    // Tap login button
    await element(by.id('login-button')).tap();

    // transit home screen after login
    await waitFor(element(by.id('home-screen'))).toBeVisible().withTimeout(10000);

    // Verify we’re on home
    await expect(element(by.id('home-screen'))).toBeVisible();
  });

});
