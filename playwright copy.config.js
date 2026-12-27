

const { defineConfig } = require('@playwright/test')

const config = defineConfig({

  testDir: './tests',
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
        headless: false
      },
    },

    {

      name: "Safari",

      use: {

        browserName: "webkit",
        headless: false
      }

    }



  ]




});

module.exports = config


