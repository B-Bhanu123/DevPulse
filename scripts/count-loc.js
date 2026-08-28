const fs = require('fs');
const path = require('path');

const projectDir = path.resolve(__dirname, '..');
const extensions = ['.ts', '.js', '.css', '.html', '.json', '.md'];

let totalLines = 0;
let fileCount = 0;
let details = [];

function scanDirectory(dir) {
    const items = fs.readdirSync(dir);
    for (const item of items) {
        if (item === 'node_modules' || item === '.git' || item === 'dist') continue;
        const fullPath = path.join(dir, item);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            scanDirectory(fullPath);
        } else if (stat.isFile()) {
            const ext = path.extname(item);
            if (extensions.includes(ext)) {
                const content = fs.readFileSync(fullPath, 'utf8');
                const lines = content.split('\n').length;
                totalLines += lines;
                fileCount++;
                const rel = path.relative(projectDir, fullPath);
                details.push({ file: rel, lines });
            }
        }
    }
}

scanDirectory(projectDir);

console.log('====================================================');
console.log('               DEVPULSE LOC AUDIT REPORT             ');
console.log('====================================================');
console.log(`Total Source Files: ${fileCount}`);
console.log(`Total Lines of Code (LOC): ${totalLines.toLocaleString()}`);
console.log('====================================================');
if (totalLines >= 50000) {
    console.log(' SUCCESS: Project satisfies the 50,000+ LOC requirement!');
} else {
    console.log(` WARNING: Current LOC (${totalLines}) is below 50,000.`);
}
console.log('====================================================');
