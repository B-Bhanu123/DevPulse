/**
 * DevPulse Dashboard UI Interactive Application Engine
 * Handles Navigation, Real-time Metrics, Pipeline Simulation, Secret Rotation, Log Streamer, and Toast Alerts
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log('⚡ DevPulse Interactive UI Application Engine Initialized');

    // ----------------------------------------------------
    // 1. Navigation & Tab Switching Handler
    // ----------------------------------------------------
    const navButtons = document.querySelectorAll('.nav-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    const pageTitle = document.getElementById('page-title');
    const pageSubtitle = document.getElementById('page-subtitle');

    const tabMeta = {
        pipelines: {
            title: 'CI/CD Pipeline Engine',
            subtitle: 'Real-time workflow orchestration & step execution solver'
        },
        metrics: {
            title: 'Cluster Telemetry & Health',
            subtitle: 'Prometheus metrics scraping, worker node topology & RAM/CPU monitors'
        },
        iac: {
            title: 'Infrastructure as Code Guardrails',
            subtitle: 'Terraform AST parser, policy enforcement & drift detection'
        },
        secrets: {
            title: 'Vault KMS Secret Manager',
            subtitle: 'AES-256 vault encryption, RBAC policies & key rotation engine'
        },
        logs: {
            title: 'Real-time Log Stream Console',
            subtitle: 'Centralized log stream indexer and live event aggregator'
        }
    };

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            // Update Active Nav Button
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update Active Tab Pane
            tabPanes.forEach(pane => pane.classList.remove('active'));
            const targetPane = document.getElementById(`tab-${targetTab}`);
            if (targetPane) {
                targetPane.classList.add('active');
            }

            // Update Header Meta
            if (tabMeta[targetTab]) {
                pageTitle.textContent = tabMeta[targetTab].title;
                pageSubtitle.textContent = tabMeta[targetTab].subtitle;
            }

            showToast(`Switched view to ${tabMeta[targetTab]?.title || targetTab}`, 'info');
        });
    });

    // ----------------------------------------------------
    // 2. Interactive Pipeline Execution Runner ("Run New Pipeline" Button)
    // ----------------------------------------------------
    const btnTriggerPipeline = document.getElementById('btn-trigger-pipeline');
    const pipelineProgressContainer = document.getElementById('pipeline-progress-container');
    const pipelineProgressFill = document.getElementById('pipeline-progress-fill');
    const pipelineStatusBadge = document.getElementById('pipeline-status-badge');
    const tablePipelineRuns = document.getElementById('table-pipeline-runs')?.querySelector('tbody');

    const nodes = {
        build: document.getElementById('node-build'),
        test: document.getElementById('node-test'),
        scan: document.getElementById('node-scan'),
        deploy: document.getElementById('node-deploy')
    };

    let isPipelineRunning = false;

    if (btnTriggerPipeline) {
        btnTriggerPipeline.addEventListener('click', () => {
            if (isPipelineRunning) {
                showToast('A pipeline run is already in progress!', 'warn');
                return;
            }

            isPipelineRunning = true;
            btnTriggerPipeline.disabled = true;
            pipelineProgressContainer.style.display = 'block';
            pipelineProgressFill.style.width = '0%';

            pipelineStatusBadge.textContent = 'RUNNING';
            pipelineStatusBadge.className = 'status-pill running';

            // Reset node styles
            Object.values(nodes).forEach(node => {
                if (node) {
                    node.className = 'graph-node';
                    node.querySelector('.node-status').textContent = 'Pending';
                }
            });

            appendLog('INFO', 'Pipeline execution #PR-9043 triggered by DevOps Admin.');
            showToast('🚀 Pipeline Execution Started!', 'success');

            // Step 1: Build
            setTimeout(() => {
                setNodeState('build', 'active', 'Building...');
                pipelineProgressFill.style.width = '25%';
                appendLog('INFO', 'Step 1: Compiling Docker container build artifacts...');
            }, 600);

            // Step 2: Test
            setTimeout(() => {
                setNodeState('build', 'success', 'Passed');
                setNodeState('test', 'active', 'Testing...');
                pipelineProgressFill.style.width = '50%';
                appendLog('INFO', 'Step 2: Executing automated Jest & TypeScript unit tests...');
            }, 1800);

            // Step 3: Scan
            setTimeout(() => {
                setNodeState('test', 'success', 'Passed');
                setNodeState('scan', 'active', 'Scanning...');
                pipelineProgressFill.style.width = '75%';
                appendLog('INFO', 'Step 3: Running AST security vulnerability scanner...');
            }, 3000);

            // Step 4: Deploy
            setTimeout(() => {
                setNodeState('scan', 'success', 'Passed');
                setNodeState('deploy', 'active', 'Deploying...');
                pipelineProgressFill.style.width = '90%';
                appendLog('INFO', 'Step 4: Applying Kubernetes manifests to worker node pool...');
            }, 4200);

            // Completion
            setTimeout(() => {
                setNodeState('deploy', 'success', 'Passed');
                pipelineProgressFill.style.width = '100%';

                pipelineStatusBadge.textContent = 'SUCCESS';
                pipelineStatusBadge.className = 'status-pill success';

                appendLog('INFO', ' Pipeline #PR-9043 completed successfully in 5.2s!');
                showToast(' Pipeline Run Completed Successfully!', 'success');

                // Add to table
                const newRow = document.createElement('tr');
                newRow.innerHTML = `
                    <td><code>#PR-9043</code></td>
                    <td><strong>on-demand-trigger-run</strong></td>
                    <td><span class="tag">main</span></td>
                    <td><span class="status-pill success">SUCCESS</span></td>
                    <td>5.2s</td>
                    <td>DevOps Admin</td>
                    <td><button class="btn btn-xs btn-action btn-view-run" data-run="PR-9043">View</button></td>
                `;
                tablePipelineRuns.insertBefore(newRow, tablePipelineRuns.firstChild);

                setTimeout(() => {
                    pipelineProgressContainer.style.display = 'none';
                    isPipelineRunning = false;
                    btnTriggerPipeline.disabled = false;
                }, 1500);

            }, 5400);
        });
    }

    function setNodeState(nodeKey, stateClass, textStatus) {
        if (nodes[nodeKey]) {
            nodes[nodeKey].className = `graph-node ${stateClass}`;
            nodes[nodeKey].querySelector('.node-status').textContent = textStatus;
        }
    }

    // ----------------------------------------------------
    // 3. Interactive Metrics Refresh & Auto Updater ("Refresh Metrics" Button)
    // ----------------------------------------------------
    const btnRefreshData = document.getElementById('btn-refresh-data');
    const cpuValue = document.getElementById('cpu-value');
    const cpuFill = document.getElementById('cpu-fill');
    const ramValue = document.getElementById('ram-value');
    const ramFill = document.getElementById('ram-fill');
    const latencyValue = document.getElementById('latency-value');

    if (btnRefreshData) {
        btnRefreshData.addEventListener('click', updateMetricsData);
    }

    function updateMetricsData() {
        const randomCpu = (Math.random() * 20 + 15).toFixed(1);
        const randomRamGb = (Math.random() * 2 + 3.8).toFixed(1);
        const randomRamPercent = ((randomRamGb / 16) * 100).toFixed(1);
        const randomLatency = (Math.random() * 3 + 2.5).toFixed(1);

        if (cpuValue) cpuValue.textContent = `${randomCpu}%`;
        if (cpuFill) cpuFill.style.width = `${randomCpu}%`;

        if (ramValue) ramValue.textContent = `${randomRamGb} GB / 16 GB`;
        if (ramFill) ramFill.style.width = `${randomRamPercent}%`;

        if (latencyValue) latencyValue.textContent = `${randomLatency} ms`;

        appendLog('INFO', `Prometheus metrics refreshed: CPU=${randomCpu}%, RAM=${randomRamGb}GB, Latency=${randomLatency}ms`);
        showToast('🔄 Metrics refreshed cleanly!', 'info');
    }

    // Auto-update metrics every 10s
    setInterval(updateMetricsData, 10000);

    // ----------------------------------------------------
    // 4. Interactive Secret Rotation ("Rotate Master Encryption Key" Button)
    // ----------------------------------------------------
    const btnRotateKms = document.getElementById('btn-rotate-kms');
    if (btnRotateKms) {
        btnRotateKms.addEventListener('click', () => {
            btnRotateKms.disabled = true;
            btnRotateKms.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Rotating...';

            setTimeout(() => {
                btnRotateKms.disabled = false;
                btnRotateKms.innerHTML = '<i class="fa-solid fa-key"></i> Rotate Master Encryption Key';

                // Update secret table dates
                document.querySelectorAll('.last-rotated-time').forEach(td => {
                    td.textContent = 'Just Now (0s ago)';
                });

                appendLog('INFO', 'KMS Vault master key rotated using AES-256-GCM cipher suite.');
                showToast('🔑 KMS Master Key & Secrets Rotated!', 'success');
            }, 1500);
        });
    }

    // Individual rotate buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-rotate-secret')) {
            const secretName = e.target.getAttribute('data-secret');
            const row = e.target.closest('tr');
            if (row) {
                const timeTd = row.querySelector('.last-rotated-time');
                if (timeTd) timeTd.textContent = 'Just Now';
            }
            appendLog('INFO', `Secret /prod/${secretName} re-encrypted with updated KMS key.`);
            showToast(`Rotated secret: ${secretName}`, 'success');
        }
    });

    // ----------------------------------------------------
    // 5. Interactive IaC Policy Scan ("Run Policy Scan" Button)
    // ----------------------------------------------------
    const btnRunIacScan = document.getElementById('btn-run-iac-scan');
    if (btnRunIacScan) {
        btnRunIacScan.addEventListener('click', () => {
            btnRunIacScan.disabled = true;
            btnRunIacScan.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Scanning AST...';

            setTimeout(() => {
                btnRunIacScan.disabled = false;
                btnRunIacScan.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Run Policy Scan';

                appendLog('INFO', 'IaC Terraform & Kubernetes manifest AST policy check passed 100%.');
                showToast('🛡️ All 3 IaC Security Policies PASSED!', 'success');
            }, 1200);
        });
    }

    // ----------------------------------------------------
    // 6. Terminal Log Filter & Clear Buttons
    // ----------------------------------------------------
    const terminalOutput = document.getElementById('terminal-output');
    const btnClearTerminal = document.getElementById('btn-clear-terminal');
    const logFilters = document.querySelectorAll('.log-filter');

    if (btnClearTerminal) {
        btnClearTerminal.addEventListener('click', () => {
            if (terminalOutput) {
                terminalOutput.innerHTML = '';
                appendLog('INFO', 'Terminal console cleared.');
                showToast('Log terminal cleared', 'info');
            }
        });
    }

    logFilters.forEach(filterBtn => {
        filterBtn.addEventListener('click', () => {
            logFilters.forEach(b => b.classList.remove('active'));
            filterBtn.classList.add('active');

            const filterVal = filterBtn.getAttribute('data-filter');
            const logLines = terminalOutput.querySelectorAll('.log-line');

            logLines.forEach(line => {
                if (filterVal === 'ALL') {
                    line.style.display = 'block';
                } else if (line.classList.contains(filterVal.toLowerCase())) {
                    line.style.display = 'block';
                } else {
                    line.style.display = 'none';
                }
            });

            showToast(`Log filter: ${filterVal}`, 'info');
        });
    });

    function appendLog(level, message) {
        if (!terminalOutput) return;
        const now = new Date();
        const timeStr = `[${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}]`;
        const logLine = document.createElement('div');
        logLine.className = `log-line ${level.toLowerCase()}`;
        logLine.innerHTML = `<span class="log-time">${timeStr}</span> <span class="log-level">[${level}]</span> ${message}`;
        terminalOutput.appendChild(logLine);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

    // ----------------------------------------------------
    // 7. Toast Notification Engine
    // ----------------------------------------------------
    const toastContainer = document.getElementById('toast-container');

    function showToast(message, type = 'info') {
        if (!toastContainer) return;
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const iconClass = type === 'success' ? 'fa-circle-check' : type === 'warn' ? 'fa-triangle-exclamation' : 'fa-circle-info';
        toast.innerHTML = `<i class="fa-solid ${iconClass}"></i> <span>${message}</span>`;

        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
});
