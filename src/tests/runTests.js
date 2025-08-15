import testDatabaseOperations from './databaseTest.js';

console.log('Starting tests...');
testDatabaseOperations()
    .then(() => console.log('Tests completed'))
    .catch(error => console.error('Test execution failed:', error)); 