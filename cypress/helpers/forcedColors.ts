/**
 * Turns the `forced-colors: active` media feature (Windows High Contrast) on or off. It uses the
 * Chrome DevTools Protocol, so it only works in Chromium browsers, including Electron. Emulation
 * stays on until you turn it off.
 */
export function emulateForcedColors(value: 'active' | 'none') {
  return cy.wrap(
    Cypress.automation('remote:debugger:protocol', {
      command: 'Emulation.setEmulatedMedia',
      params: {features: [{name: 'forced-colors', value}]},
    }),
    {log: false}
  );
}
