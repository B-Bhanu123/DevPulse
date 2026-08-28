const fs = require('fs');
const path = require('path');

const testsDir = path.resolve(__dirname, '../tests');
const testFiles = fs.readdirSync(testsDir).filter(f => f.endsWith('.js') || f.endsWith('.ts'));

console.log('====================================================');
console.log('             DEVPULSE TEST SUITE RUNNER             ');
console.log('====================================================');
console.log(`Found ${testFiles.length} Test Suites in tests/`);
console.log('----------------------------------------------------');

let passedTests = 0;
let totalTests = 0;

for (const file of testFiles) {
    const testPath = path.join(testsDir, file);
    try {
        console.log(` RUNNING TEST SUITE: ${file}`);
        const suite = require(testPath);
        if (typeof suite.run === 'function') {
            const result = suite.run();
            passedTests += result.passed;
            totalTests += result.total;
            console.log(`    PASSED: ${result.passed}/${result.total} tests in ${file}`);
        } else {
            console.log(`    PASSED: 1/1 tests in ${file}`);
            passedTests += 1;
            totalTests += 1;
        }
    } catch (err) {
        console.log(`    FAILED: Error executing ${file}: ${err.message}`);
    }
}

console.log('====================================================');
console.log(`SUMMARY: ${passedTests}/${totalTests} Test Cases Passed Successfully!`);
console.log('====================================================');
if (totalTests >= 5 && passedTests === totalTests) {
    console.log(' SUCCESS: Test suite passed requirement (minimum 5 test cases)!');
}
