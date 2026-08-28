/**
 * DevPulse Dashboard UI Interactive Application Engine
 * Handles Navigation, Real-time Metrics, Pipeline Simulation, Secret Rotation, Log Streamer, Modal Popup, and Toast Alerts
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

                // Add to table with interactive View button
                const newRow = document.createElement('tr');
                newRow.innerHTML = `
                    <td><code>#PR-9043</code></td>
                    <td><strong>on-demand-trigger-run</strong></td>
                    <td><span class="tag">main</span></td>
                    <td><span class="status-pill success">SUCCESS</span></td>
                    <td>5.2s</td>
                    <td>DevOps Admin</td>
                    <td><button class="btn btn-xs btn-primary btn-view-run" data-run="PR-9043"><i class="fa-solid fa-eye"></i> View</button></td>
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
    // 3. WORKFLOW RUN DETAILS MODAL HANDLER ("View" Button Click)
    // ----------------------------------------------------
    const modalOverlay = document.getElementById('modal-workflow-details');
    const modalRunTitle = document.getElementById('modal-run-title');
    const modalRunId = document.getElementById('modal-run-id');
    const modalName = document.getElementById('modal-name');
    const modalBranch = document.getElementById('modal-branch');
    const modalStatus = document.getElementById('modal-status');
    const modalDuration = document.getElementById('modal-duration');
    const modalTrigger = document.getElementById('modal-trigger');
    const modalNode = document.getElementById('modal-node');
    const modalStepsContainer = document.getElementById('modal-steps-container');
    const modalLogsContainer = document.getElementById('modal-logs-container');

    const btnCloseModal = document.getElementById('btn-close-modal');
    const btnCloseModalFooter = document.getElementById('btn-close-modal-footer');

    // Workflow dataset for modal popups
    const workflowDataset = {
        'PR-9043': {
            runId: '#PR-9043',
            name: 'on-demand-trigger-run',
            branch: 'main (a7b4974)',
            status: 'SUCCESS',
            duration: '5.2s',
            trigger: 'DevOps Admin',
            node: 'us-east-node-01',
            steps: [
                { name: '1. build_container_artifact', desc: 'Docker image compiled cleanly (v1.0.43)', time: '1.2s' },
                { name: '2. execute_unit_test_suite', desc: 'Passed 7 test suites across all modules', time: '1.6s' },
                { name: '3. ast_security_policy_scan', desc: 'No vulnerabilities or drift detected', time: '1.1s' },
                { name: '4. k8s_pod_deployment', desc: 'Applied 160 pod updates seamlessly', time: '1.3s' }
            ],
            logs: [
                '[INFO] Triggering workflow #PR-9043 on-demand...',
                '[INFO] Compiling TypeScript source files into dist/ bundle...',
                '[INFO] Running test runner: 7/7 test suites PASSED.',
                '[INFO] Deployment verified on cluster master us-east-node-01.'
            ]
        },
        'PR-9042': {
            runId: '#PR-9042',
            name: 'production-deploy-main',
            branch: 'main (1210e62)',
            status: 'SUCCESS',
            duration: '38.2s',
            trigger: 'github-actions[bot]',
            node: 'us-east-node-01',
            steps: [
                { name: '1. build_docker_image', desc: 'Compiled Docker production bundle with tag v1.0.42', time: '12.4s' },
                { name: '2. run_jest_unit_tests', desc: 'Executed 7 test suites across pipeline, secrets, IaC, and API', time: '14.1s' },
                { name: '3. security_sast_scan', desc: 'Scanned AST code for vulnerability compliance', time: '6.2s' },
                { name: '4. k8s_deploy_production', desc: 'Applied deployment manifests to Kubernetes node pool us-east-node-01', time: '5.5s' }
            ],
            logs: [
                '[INFO] Starting Workflow Run #PR-9042...',
                '[INFO] Pulling base image node:18-alpine...',
                '[INFO] Running test runner: 7/7 suites PASSED (100%).',
                '[INFO] Kubernetes ingress updated. Workflow run #PR-9042 completed cleanly.'
            ]
        },
        'PR-9041': {
            runId: '#PR-9041',
            name: 'staging-integration-test',
            branch: 'feature/auth',
            status: 'SUCCESS',
            duration: '44.1s',
            trigger: 'developer@devpulse.io',
            node: 'us-east-node-02',
            steps: [
                { name: '1. checkout_codebase', desc: 'Checked out branch feature/auth', time: '4.1s' },
                { name: '2. build_staging_bundle', desc: 'Compiled staging artifacts with JWT middleware', time: '18.2s' },
                { name: '3. integration_test_suite', desc: 'Executed API & Vault secret authentication tests', time: '15.6s' },
                { name: '4. staging_cluster_sync', desc: 'Deployed to staging node pool us-east-node-02', time: '6.2s' }
            ],
            logs: [
                '[INFO] Starting Staging Integration Pipeline #PR-9041...',
                '[INFO] Checking out branch feature/auth...',
                '[INFO] Integration tests passed 100%. Staging environment updated.'
            ]
        },
        'PR-9040': {
            runId: '#PR-9040',
            name: 'security-audit-scan',
            branch: 'main',
            status: 'SUCCESS',
            duration: '18.5s',
            trigger: 'scheduled-cron',
            node: 'us-east-node-03',
            steps: [
                { name: '1. iac_ast_parse', desc: 'Parsed HCL and Kubernetes manifest trees', time: '5.2s' },
                { name: '2. static_analysis_scan', desc: 'Evaluated S3, Ingress, and SecurityContext guardrails', time: '8.1s' },
                { name: '3. kms_vault_audit', desc: 'Audited AES-256 secret key rotation schedule', time: '5.2s' }
            ],
            logs: [
                '[INFO] Running scheduled security compliance audit #PR-9040...',
                '[INFO] 3/3 IaC security guardrails PASSED cleanly.',
                '[INFO] Security audit completed with 0 warnings.'
            ]
        }
    };

    // Event Listener for "View" Buttons
    document.addEventListener('click', (e) => {
        const viewBtn = e.target.closest('.btn-view-run');
        if (viewBtn) {
            const runId = viewBtn.getAttribute('data-run');
            openWorkflowModal(runId);
        }
    });

    function openWorkflowModal(runId) {
        const data = workflowDataset[runId] || {
            runId: `#${runId}`,
            name: 'devpulse-pipeline-run',
            branch: 'main',
            status: 'SUCCESS',
            duration: '22.0s',
            trigger: 'DevOps Admin',
            node: 'us-east-node-01',
            steps: [
                { name: '1. step_execution', desc: 'Pipeline step processed successfully', time: '10.0s' }
            ],
            logs: [
                `[INFO] Workflow run #${runId} execution completed.`
            ]
        };

        if (modalRunTitle) modalRunTitle.textContent = `Workflow Details: ${data.name}`;
        if (modalRunId) modalRunId.textContent = data.runId;
        if (modalName) modalName.textContent = data.name;
        if (modalBranch) modalBranch.textContent = data.branch;
        if (modalStatus) {
            modalStatus.textContent = data.status;
            modalStatus.className = `status-pill ${data.status.toLowerCase()}`;
        }
        if (modalDuration) modalDuration.textContent = data.duration;
        if (modalTrigger) modalTrigger.textContent = data.trigger;
        if (modalNode) modalNode.textContent = data.node;

        // Render Steps List
        if (modalStepsContainer) {
            modalStepsContainer.innerHTML = '';
            data.steps.forEach(step => {
                const stepEl = document.createElement('div');
                stepEl.className = 'step-item passed';
                stepEl.innerHTML = `
                    <div class="step-icon"><i class="fa-solid fa-circle-check"></i></div>
                    <div class="step-details">
                        <strong>${step.name}</strong>
                        <p>${step.desc}</p>
                    </div>
                    <span class="step-time">${step.time}</span>
                `;
                modalStepsContainer.appendChild(stepEl);
            });
        }

        // Render Console Logs
        if (modalLogsContainer) {
            modalLogsContainer.innerHTML = '';
            data.logs.forEach(log => {
                const logEl = document.createElement('div');
                logEl.className = 'log-line info';
                logEl.textContent = log;
                modalLogsContainer.appendChild(logEl);
            });
        }

        // Show Modal
        if (modalOverlay) {
            modalOverlay.style.display = 'flex';
            showToast(`Opened workflow details for ${data.runId}`, 'info');
        }
    }

    function closeModal() {
        if (modalOverlay) {
            modalOverlay.style.display = 'none';
        }
    }

    if (btnCloseModal) btnCloseModal.addEventListener('click', closeModal);
    if (btnCloseModalFooter) btnCloseModalFooter.addEventListener('click', closeModal);

    // Close on backdrop click
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });
    }

    // Close on Escape key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay && modalOverlay.style.display === 'flex') {
            closeModal();
        }
    });

    // ----------------------------------------------------
    // 4. Interactive Metrics Refresh & Auto Updater ("Refresh Metrics" Button)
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
    // 5. Interactive Secret Rotation ("Rotate Master Encryption Key" Button)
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
    // 6. Interactive IaC Policy Scan ("Run Policy Scan" Button)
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
    // 7. Terminal Log Filter & Clear Buttons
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
    // 8. Toast Notification Engine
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
