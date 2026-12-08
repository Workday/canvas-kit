#!/usr/bin/env bash
# Create an issue, add it to a ProjectsV2 board and set single-select fields.
# Usage: create-issue.sh --host H --repo O/R --title T --body-file F [--label L]... [--assignee A]
#                        [--project N --project-owner O] [--field "Name=Option"]...
set -euo pipefail

host=""; repo=""; title=""; body_file=""; project=""; project_owner=""
labels=(); fields=(); assignee=""
while [[ $# -gt 0 ]]; do
  case "$1" in
    --host) host="$2"; shift 2;;
    --repo) repo="$2"; shift 2;;
    --title) title="$2"; shift 2;;
    --body-file) body_file="$2"; shift 2;;
    --label) labels+=("$2"); shift 2;;
    --assignee) assignee="$2"; shift 2;;
    --project) project="$2"; shift 2;;
    --project-owner) project_owner="$2"; shift 2;;
    --field) fields+=("$2"); shift 2;;
    *) echo "unknown arg: $1" >&2; exit 2;;
  esac
done
[[ -n "$repo" && -n "$title" && -n "$body_file" ]] || { echo "need --repo, --title, --body-file" >&2; exit 2; }
[[ -z "$host" ]] || export GH_HOST="$host"

gh auth status ${host:+--hostname "$host"} >/dev/null 2>&1 || { echo "gh is not authenticated for ${host:-github.com}" >&2; exit 1; }

# Check board prerequisites before creating anything, so a missing tool never leaves an orphan issue.
if [[ -n "$project" ]]; then
  command -v jq >/dev/null 2>&1 || { echo "jq is required for the board step; install it (brew install jq)" >&2; exit 1; }
  gh project --help >/dev/null 2>&1 || { echo "gh project is unavailable; upgrade to gh 2.31 or newer (brew upgrade gh)" >&2; exit 1; }
fi

args=(issue create --repo "$repo" --title "$title" --body-file "$body_file")
for l in ${labels[@]+"${labels[@]}"}; do args+=(--label "$l"); done
[[ -z "$assignee" ]] || args+=(--assignee "$assignee")
url="$(gh "${args[@]}")"
echo "$url"

[[ -n "$project" ]] || exit 0

owner="${project_owner:-${repo%%/*}}"
if ! item_id="$(gh project item-add "$project" --owner "$owner" --url "$url" --format json --jq '.id')"; then
  echo "warning: issue created but not added to project $project; add it by hand: $url" >&2
  exit 0
fi
[[ ${#fields[@]} -gt 0 ]] || exit 0

if ! project_id="$(gh project view "$project" --owner "$owner" --format json --jq '.id')" ||
  ! field_json="$(gh project field-list "$project" --owner "$owner" --format json)"; then
  echo "warning: could not read project $project fields; set them by hand: $url" >&2
  exit 0
fi
for f in "${fields[@]}"; do
  name="${f%%=*}"; option="${f#*=}"
  field_id="$(jq -r --arg n "$name" '.fields[]|select(.name==$n)|.id' <<<"$field_json")"
  option_id="$(jq -r --arg n "$name" --arg o "$option" '.fields[]|select(.name==$n)|.options[]?|select(.name==$o)|.id' <<<"$field_json")"
  if [[ -z "$field_id" || -z "$option_id" ]]; then
    echo "warning: board field '$name=$option' not found; skipped" >&2; continue
  fi
  gh project item-edit --id "$item_id" --project-id "$project_id" --field-id "$field_id" \
    --single-select-option-id "$option_id" >/dev/null ||
    echo "warning: could not set board field '$name=$option'; set it by hand: $url" >&2
done
