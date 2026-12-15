
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

    testDir: './tests',

    timeout: 60000,

    reporter: 'html',

    use: {

        baseURL: 'https://opensource-demo.orangehrmlive.com',

        browserName: 'chromium',

        headless: false,

        screenshot: 'only-on-failure',

        trace: 'retain-on-failure'

    }

});
