# Changesets

YLUI uses [Changesets](https://github.com/changesets/changesets) to version and
publish the `ylui` package.

```bash
pnpm changeset          # describe your change and pick a semver bump
pnpm version-packages   # apply version bumps and update package changelogs
pnpm release            # build and publish packages to npm
```

Only `packages/ui` (`ylui`) is published; the tokens, themes and config packages
are private workspace packages bundled into the published artifact.
