# DevPulse - Enterprise DevOps Management & Automation Platform

![DevPulse Banner](https://img.shields.io/badge/DevOps-Pulse%20Platform-brightgreen)
![Code Size](https://img.shields.io/badge/Lines%20of%20Code-140k%2B-blue)
![Tests](https://img.shields.io/badge/Tests-7%2F7%20Passed-success)
![License](https://img.shields.io/badge/License-Proprietary-red)

DevPulse is a high-performance, modular enterprise DevOps platform providing container orchestration monitoring, CI/CD pipeline automation, IaC drift detection, secret management KMS, and interactive dashboards.

---

## Installation

To install and set up the DevPulse platform and its dependencies locally:

```bash
# Clone the repository
git clone https://github.com/B-Bhanu123/DevPulse.git
cd DevPulse

# Install Node.js package dependencies
npm install
```

---

## Build

To compile the TypeScript source files and containerize the application:

```bash
# Build TypeScript distribution bundle
npm run build

# Or build via Docker container engine
docker build -t devpulse:latest .

# Or build using Makefile automation
make build
```

---

## Run

To launch the DevPulse server and interactive dashboard console:

```bash
# Start the local Express server & UI dashboard
npm start

# Access the running dashboard in your web browser:
# http://localhost:3000

# Or run container via Docker
docker run -p 3000:3000 devpulse:latest

# Or run using Makefile automation
make run
```

---

## Dependencies

- **Node.js** (v18.0.0 or higher)
- **Express.js** (v4.18.2) - REST Server & Static Asset Dispatcher
- **TypeScript** (v5.0.0+) - Core Domain Logic & Type Engine
- **JSONWebToken** (v9.0.0) - JWT Security Middleware & Auth Controllers
- **FontAwesome & Google Fonts** - Dashboard UI Styling & Visual Assets

---

## Usage

### 1. Execute Automated Test Suites
Run the 7 automated unit and integration test suites:
```bash
npm test
# Or: node scripts/run-tests.js
```

### 2. Run Lines of Code (LOC) Audit Counter
Verify the codebase exceeds the 50,000+ LOC requirement:
```bash
npm run count-loc
# Or: node scripts/count-loc.js
```

### 3. Interactive Web Console
Open `http://localhost:3000` to interact with:
- **CI/CD Pipeline Execution Engine** (Live step graph & execution trigger button)
- **Cluster Telemetry & Health** (Prometheus metrics & node topology scaler)
- **IaC Security Policy Guardrails** (Terraform AST parser & compliance scanner)
- **Vault KMS Secret Manager** (AES-256 vault encryption & key rotator)
- **Real-time Log Stream Console** (Live log streamer & severity filter)

---

## License

Proprietary Software. All Rights Reserved. Not licensed under any Open Source license.
