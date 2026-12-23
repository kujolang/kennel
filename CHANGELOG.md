# Changelog

## 1.2.2 - 2026-12-23

- Verify compatibility with the official Kujo 1.11.0 release.
- Fetch exact Git commits without cloning entire histories and isolate replacement backups. Refresh registry pages and sitemap generation.
- Lock annotated Git tags and semver selections to their checkout commit.
  Semver installs try a shallow clone and verify its commit before use.

- Use native sort for lockfile package ordering and preserve input order for names that differ only by case.
- Continue searching configured registry mirrors when an index cannot be read. Print the first error when no index can be searched.
- Confine static package metadata reads to the configured index directory using the runtime's rooted file reader.
- Remove incomplete registry install staging when the final rename fails.

## [1.2.1] - 2026-10-21

- Align release metadata and verification with the current supported toolchain.

## [1.2.0] - 2026-10-14

- Emit canonical registry directory URLs while preserving immutable historical packages.

- Add opt-in declaration-only manifest/dependency inspection for host integrations without checking local dependency paths. Existing install checks remain active.
- Preserve empty dependency/package defaults when optional manifest or lockfile fields are omitted.

## [1.1.1] - 2026-09-29

- Write verified bootstrap archives as bytes and preserve module boundaries in the standalone installer.
- Preserve exact reviewed Git dependency identities and global command metadata in published registry packages.
- Keep versioned package routes intact through Cloudflare and reconcile public runtime guidance with Kujo 1.6.0.
- Align client version metadata and verify the release against Kujo 1.6.0 while retaining the 1.4.0 minimum.


- Exclude generated root `artifacts/` without deleting legitimate source modules such as `src/agents/artifacts/store.kujo`. Secret, symlink and immutable-version checks remain unchanged. Existing published archives are never rewritten.

## [1.1.0] - 2026-09-13

- Official HTTPS package distribution, verified immutable archives, provenance consistency checks and content-addressed cache.
- Per-user installer and `kennel` launcher, runtime checks, repeatable PATH setup and `kennel self update`.
- `kennel tool install/update/list/remove`: isolated global packages, explicit `[bin]` commands, legacy `[kujo].entry` fallback, atomic activation and command collision protection.
- Registry website onboarding, Tabler copy controls, mobile navigation and official Kujo typography.

- Kujo-native bootstrap, global command management and deterministic release publishing; no consumer Python dependency.
- Requires published Kujo 1.4.0 or newer.
- Bounded retries recover transient GitHub API read failures while authorization, schema and integrity failures remain fatal.

### Registry foundation

- Native HTTPS registry resolution, verified release archives, safe staging extraction and content-addressed caching.
- Additive schema-1 lock metadata for exact archives and release provenance.
- Central deterministic release builder, reusable GitHub Release publication, static Pages registry and historical-release backfill.
- Installation requires Kujo 1.4.0; existing local/source and hosted command contracts are preserved.

## [1.0.1] - 2026-08-30

- Hardened dependency identifiers, install paths, hosted-registry authorization, and invalid token-store handling.
- Made package replacement transactional and restored the previous installation when clone, checkout, revision, or copy operations fail.
- Added crash-safe atomic persistence for manifests, lockfiles, registry metadata, scaffolds, rollback restoration, and private mode-`0600` token stores.
- Corrected benchmark report serialization so generated artifacts are valid, schema-checked JSON.
- Added regression coverage for symlink containment, rollback, atomic persistence, token replacement, and installer cleanup.
- Declared Kujo 1.0.0 as the minimum supported runtime for the required atomic and private-file primitives.
- Repaired release CI by supplying the explicit stable Rust toolchain required by the pinned setup action.

## [1.0.0] - 2026-08-08

- Declared the documented local, source, static-index, and local hosted-registry workflows stable.
- Aligned Kujo and Kennel package metadata with the official 1.0 release.
- Preserved deterministic lockfile, source-policy, trust-policy, and hosted-registry validation gates.
