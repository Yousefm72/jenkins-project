const assert = require('assert');
const message = require('./app');

assert.strictEqual(message(), 'Hello from Jenkins!');

console.log('All tests passed!');
