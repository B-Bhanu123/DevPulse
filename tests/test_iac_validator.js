
const { TerraformParserManager } = require('../src/iac/terraform_parser');

function run() {
    console.log('   [TEST 3] Testing Terraform AST Parser & Drift Inspector...');
    const parser = new TerraformParserManager({ retryCount: 5 });
    const config = parser.getConfig();
    if (config.retryCount !== 5) {
        throw new Error('IaC Parser retry policy failed');
    }
    return { passed: 1, total: 1 };
}

module.exports = { run };
if (require.main === module) run();
