#!/usr/bin/env bash
set -euo pipefail

[[ "${PR_NUMBER:-}" =~ ^[0-9]+$ ]] || { echo "Invalid PR number"; exit 1; }
marker="[release-pr:${PR_NUMBER}]"
bump=patch
shopt -s nocasematch
breaking_pattern='^[a-z]+(\([^)]*\))?!:'
feature_pattern='^feat(\([^)]*\))?:'
if [[ ${PR_TITLE:-} =~ $breaking_pattern ]]; then
  bump=major
elif [[ ${PR_TITLE:-} =~ $feature_pattern ]]; then
  bump=minor
fi
shopt -u nocasematch
git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"

# Retry against the latest main if another merge or release wins the push.
for attempt in 1 2 3 4 5; do
  git fetch origin main --tags
  git reset --hard origin/main

  # A rerun can resume release creation after the version commit was pushed.
  existing=$(git log origin/main -1 --format=%H --fixed-strings --grep="$marker")
  if [[ -n "$existing" ]]; then
    version=$(git tag --points-at "$existing" | grep -E '^v[0-9]+\.[0-9]+\.[0-9]+$' | head -n 1 || true)
    [[ -n "$version" ]] || { echo "Version tag missing for $marker"; exit 1; }
    break
  fi

  current=$(node -p "require('./package.json').version")
  # The redesign already sets 3.0.0. Publish that initial release once.
  if [[ "$current" == "3.0.0" ]] && ! git rev-parse --verify --quiet refs/tags/v3.0.0 >/dev/null; then
    version="v3.0.0"
  else
    npm version "$bump" --no-git-tag-version --ignore-scripts
    version="v$(node -p "require('./package.json').version")"
  fi
  if git rev-parse --verify --quiet "refs/tags/$version" >/dev/null; then
    echo "Tag $version already exists. Check package version and tags."
    exit 1
  fi
  git add package.json package-lock.json
  git commit --allow-empty -m "chore: release $version $marker"
  git tag -a "$version" -m "Release $version"
  if git push --atomic origin HEAD:refs/heads/main "refs/tags/$version"; then
    break
  fi
  git tag -d "$version"
  if [[ "$attempt" == 5 ]]; then
    echo "Unable to push version commit and tag. Check branch protection and permissions."
    exit 1
  fi
  sleep $((attempt * 2))
done

if gh release view "$version" >/dev/null 2>&1; then
  echo "Release $version already exists."
else
  gh release create "$version" --verify-tag --generate-notes --title "$version"
fi
