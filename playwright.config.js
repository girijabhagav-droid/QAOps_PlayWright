

const { defineConfig } = require('@playwright/test')

const config = defineConfig({

  testDir: './tests',

  use: {

    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000
  },
  timeout: 40 * 1000,

  expect: {

    timeout: 40 * 1000,
  },

  reporter: 'html',

  projects: [

    {
      name: "Chromium",
      use: {

        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        trace: 'retail-on-failure'

      },
    }



  ]




});

module.exports = config


