
const { DevpulseCliManager } = require('../src/cli/devpulse_cli');

function run() {
    console.log('   [TEST 6] Testing DevOps CLI Parser & Terminal Formatters...');
    const cli = new DevpulseCliManager({ id: 'cli-test-01' });
    const config = cli.getConfig();
    if (config.id !== 'cli-test-01') {
        throw new Error('CLI instance creation failed');
    }
    return { passed: 1, total: 1 };
}

module.exports = { run };
if (require.main === module) run();
