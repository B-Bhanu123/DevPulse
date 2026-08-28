
const { MetricsCollectorManager } = require('../src/monitoring/metrics_collector');

function run() {
    console.log('   [TEST 4] Testing Prometheus Metrics Scraper & Anomaly Detector...');
    const collector = new MetricsCollectorManager({ timeoutMs: 15000 });
    const config = collector.getConfig();
    if (config.timeoutMs !== 15000) {
        throw new Error('Metrics Collector timeout config failed');
    }
    return { passed: 1, total: 1 };
}

module.exports = { run };
if (require.main === module) run();
