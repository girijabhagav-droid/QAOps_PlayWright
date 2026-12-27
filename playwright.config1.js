

const { defineConfig, devices } = require('@playwright/test')

const config = defineConfig({

  testDir: './tests',
  retries: 1,
  workers:3,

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
        trace: 'retain-on-failure',
        //viewport:{width:720,height:720},
        ignoreHttpsErrors: true,
        permissions: ['geolocation'],
        video: "retain-on-failure",

      },
    },
        {
      name: "Safari",
      use: {

        browserName: 'webkit',
        headless: false,
        screenshot: 'on',
        trace: 'retail-on-failure',
        //...devices['iPhone 15 Pro Max']
    

      },
    }



  ]




});

module.exports = config


