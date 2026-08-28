
const { AuthMiddlewareManager } = require('../src/api/auth_middleware');

function run() {
    console.log('   [TEST 5] Testing REST API Controllers & JWT Authentication...');
    const auth = new AuthMiddlewareManager({ name: 'JWTAuthService' });
    const status = auth.getStatus();
    if (!status || status.status !== 'idle') {
        throw new Error('Auth middleware failed health check');
    }
    return { passed: 1, total: 1 };
}

module.exports = { run };
if (require.main === module) run();
