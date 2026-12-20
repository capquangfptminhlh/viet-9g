import { loadPackageCatalog } from '../src/data/package-catalog.ts';

import { catalogAt } from '../src/data/package-catalog-runtime.ts';

try {
  const history = loadPackageCatalog();
  const catalog = catalogAt(history);
  console.log('Baseline: ' + history.packages.length + ' packages, ' + (history.releases?.length ?? 0) + ' updates');
  const summary = catalog.packages.reduce<Record<string, number>>((counts, pkg) => {
    counts[pkg.status] = (counts[pkg.status] || 0) + 1;
    return counts;
  }, { active: 0, operator_verified: 0, eligibility_required: 0, retired: 0, hold: 0, unverified: 0 });
  console.log(`Package catalog ${catalog.catalogVersion}: ${catalog.packages.length} packages`);
  for (const [status, count] of Object.entries(summary).sort()) console.log(`${status}: ${count}`);
} catch (error) {
  console.error(`Invalid package catalog: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
