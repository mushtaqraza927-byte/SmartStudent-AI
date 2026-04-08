const fs = require('fs');

const pkgPath = 'package.json';
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

// Replace "catalog:" with "latest"
for (const [key, value] of Object.entries(pkg.devDependencies || {})) {
    if (value === 'catalog:') {
        pkg.devDependencies[key] = 'latest';
    }
}
for (const [key, value] of Object.entries(pkg.dependencies || {})) {
    if (value === 'catalog:') {
        pkg.dependencies[key] = 'latest';
    }
}

// Remove Replit and workspace dependencies
const toRemove = [
    '@replit/vite-plugin-cartographer',
    '@replit/vite-plugin-dev-banner',
    '@replit/vite-plugin-runtime-error-modal',
    '@workspace/api-client-react'
];

toRemove.forEach(dep => {
    if (pkg.devDependencies && pkg.devDependencies[dep]) {
        delete pkg.devDependencies[dep];
    }
    if (pkg.dependencies && pkg.dependencies[dep]) {
        delete pkg.dependencies[dep];
    }
});

fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
console.log('package.json updated for local dev');
