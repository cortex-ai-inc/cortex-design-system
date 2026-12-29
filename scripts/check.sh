#!/usr/bin/env bash
# What is behind make check and make check-all. Every step runs even when another one fails.
#   scripts/check.sh           generated tokens, contrast, structure of the site
#   scripts/check.sh image     the same, plus the production image (needs Docker, opens no port)
set -uo pipefail
cd "$(dirname "$0")/.." || exit
mkdir -p .cache/logs
failed=0

# step <name> <command...>: one line on success, up to 20 lines and the log path on failure.
step() {
	local name=$1 log=.cache/logs/$1.log
	shift
	if "$@" >"$log" 2>&1; then
		echo "ok      $name$(tail -n 1 "$log" | sed 's/^/: /')"
	else
		failed=1
		echo "FAILED  $name"
		head -n 20 "$log" | sed 's/^/  /'
		[ "$(wc -l <"$log")" -le 20 ] || echo "  ... full log: $log"
	fi
}

# Builds from what git tracks plus the new files it does not ignore, as CI would after a commit.
image() (
	tag=cortex-design-system:check-$$
	context=$(mktemp -d) || exit
	mkdir "$context/site" # mktemp makes a private folder, and COPY . would give nginx that mode
	container=
	trap 'rm -rf "$context"; [ -z "$container" ] || docker rm -f "$container" >/dev/null; docker rmi "$tag" >/dev/null 2>&1 || true' EXIT
	git ls-files -coz --exclude-standard |
		while IFS= read -r -d '' file; do [ ! -e "$file" ] || printf '%s\0' "$file"; done |
		COPYFILE_DISABLE=1 tar --null -T - -cf - | tar -xf - -C "$context/site" || { echo "could not copy the code"; exit 1; }
	docker build -q -t "$tag" "$context/site" >.cache/logs/build.log 2>&1 || { tail -n 20 .cache/logs/build.log; exit 1; }
	# No published port. With --network none the start of nginx waits 10 s for a name lookup.
	container=$(docker run -d "$tag") || exit

	# COPY . publishes everything .dockerignore does not list. 50x.html comes from nginx.
	extra=$(docker exec "$container" ls -A /usr/share/nginx/html |
		grep -vxE '50x\.html|Dockerfile|assets|content|index\.html|nginx\.conf|tokens' || true)
	[ -z "$extra" ] || { echo ".dockerignore: would publish" $extra; exit 1; }

	for path in / /content/overview.html /assets/styles.css /tokens/cortex.css; do
		docker exec "$container" sh -c 'for i in $(seq 75); do
			wget -q -O /dev/null "http://127.0.0.1$1" && exit; sleep 0.2; done; exit 1' sh "$path" 2>/dev/null ||
			{ echo "$path: the image does not serve it"; exit 1; }
	done
	echo "production image serves the site and nothing else"
)

step tokens node scripts/build-tokens.mjs --check
step contrast node scripts/check-contrast.mjs
step docs node scripts/check-docs.mjs
[ "${1:-}" != image ] || step image image
exit $failed
