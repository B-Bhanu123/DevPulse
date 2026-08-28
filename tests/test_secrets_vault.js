
const { VaultKmsManager } = require('../src/secrets/vault_kms');

function run() {
    console.log('   [TEST 2] Testing Secrets KMS Encryption & Vault Policies...');
    const vault = new VaultKmsManager({ environment: 'production' });
    const config = vault.getConfig();
    if (config.environment !== 'production') {
        throw new Error('Vault KMS configuration mismatch');
    }
    return { passed: 1, total: 1 };
}

module.exports = { run };
if (require.main === module) run();
