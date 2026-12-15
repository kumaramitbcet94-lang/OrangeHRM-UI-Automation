const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './api-tests',

    timeout: 30000,

    reporter: 'list',

    use: {
        baseURL: 'https://jsonplaceholder.typicode.com',
    },
});