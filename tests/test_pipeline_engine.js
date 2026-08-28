
const { WorkflowEngineManager } = require('../src/core/workflow_engine');

function run() {
    console.log('   [TEST 1] Testing Workflow Pipeline DAG Engine...');
    const engine = new WorkflowEngineManager({ name: 'TestPipelineEngine' });
    const config = engine.getConfig();
    if (!config || config.name !== 'TestPipelineEngine') {
        throw new Error('Pipeline Engine configuration failed');
    }
    const status = engine.getStatus();
    if (status.status !== 'idle') {
        throw new Error('Invalid initial status for Workflow Engine');
    }
    return { passed: 1, total: 1 };
}

module.exports = { run };
if (require.main === module) run();
