.PHONY: up tokens check check-all lint-check lint impeccable-install impeccable-detect impeccable-detect-url

# PORT=8001 serves on another port, when 8000 is taken
PORT ?= 8000

up:
	python3 -m http.server $(PORT)

tokens:
	node scripts/build-tokens.mjs

# After every change: generated tokens, contrast, structure of the site
check:
	@scripts/check.sh

# Before the PR: the same, plus the production image (needs Docker)
check-all:
	@scripts/check.sh image

# There is no linter or formatter here: both names run the same checks and change nothing
lint-check lint: check

# Interface design (Impeccable). Needs Node.js >= 18.19. The skill is versioned in .claude/.
# The version pins only the installer, which downloads the newest skill: read the diff afterwards.
IMPECCABLE_VERSION ?= 4.13.21
IMPECCABLE := npx --yes impeccable@$(IMPECCABLE_VERSION)

# Installs or updates the skill versioned in .claude/
impeccable-install:
	$(IMPECCABLE) install -y --providers=claude --scope=project --no-hooks

# Finds interface anti-patterns in the code
impeccable-detect:
	$(IMPECCABLE) detect index.html content assets

# Finds anti-patterns in the rendered page (IMPECCABLE_URL=...)
impeccable-detect-url:
	$(IMPECCABLE) detect $(or $(IMPECCABLE_URL),http://localhost:$(PORT)/)
