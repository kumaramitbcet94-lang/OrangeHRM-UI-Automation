
const { test, expect } = require('@playwright/test');

// TC_001: Verify successful GET request
test('TC_001 - Get a post successfully', async ({ request }) => {

    const response = await request.get('/posts/1');

    // Validate status code
    expect(response.status()).toBe(200);

    // Convert response into JSON
    const responseBody = await response.json();

    // Validate response fields
    expect(responseBody.id).toBe(1);
    expect(responseBody.userId).toBe(1);
    expect(typeof responseBody.title).toBe('string');
    expect(typeof responseBody.body).toBe('string');

    console.log('GET Response:', responseBody);
});


// TC_002: Verify successful POST request
test('TC_002 - Create a new post successfully', async ({ request }) => {

    const requestBody = {
        title: 'Playwright API Testing',
        body: 'Learning API automation using JavaScript',
        userId: 1
    };

    const response = await request.post('/posts', {
        data: requestBody
    });

    // Validate status code
    expect(response.status()).toBe(201);

    const responseBody = await response.json();

    // Validate response fields
    expect(responseBody.id).toBe(101);
    expect(responseBody.title).toBe(requestBody.title);
    expect(responseBody.body).toBe(requestBody.body);
    expect(responseBody.userId).toBe(requestBody.userId);

    console.log('POST Response:', responseBody);
});


// TC_003: Verify invalid endpoint
test('TC_003 - Verify invalid API endpoint', async ({ request }) => {

    const response = await request.get('/invalid-endpoint');

    // Validate 404 Not Found
    expect(response.status()).toBe(404);

    console.log('Invalid endpoint status:', response.status());
});
