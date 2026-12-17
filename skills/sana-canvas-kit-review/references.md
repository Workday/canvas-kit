# Canvas Kit Review — Scripts and Report Template

Copy-paste blocks for [SKILL.md](SKILL.md). The rules for when and how to use them live there.

## Scope script

Builds the Bash `FILES` array: committed branch changes (if a merge base exists) plus staged and
unstaged changes. Run the scope and grep blocks in the same Bash session.

```bash
git branch --show-current
git fetch origin 2>/dev/null || true
BASE_BRANCH=$(git symbolic-ref --quiet --short refs/remotes/origin/HEAD 2>/dev/null | sed 's|^origin/||')
if [ -z "$BASE_BRANCH" ]; then
  for candidate in main master develop; do
    if git show-ref --verify --quiet "refs/remotes/origin/$candidate"; then
      BASE_BRANCH=$candidate
      break
    fi
  done
fi
MERGE_BASE=""
if [ -n "$BASE_BRANCH" ]; then
  MERGE_BASE=$(git merge-base "origin/$BASE_BRANCH" HEAD 2>/dev/null || git merge-base "$BASE_BRANCH" HEAD 2>/dev/null)
fi
if [ -z "$MERGE_BASE" ]; then
  echo "Could not resolve merge base — using uncommitted changes only" >&2
fi
FILES=()
while IFS= read -r -d '' file; do
  # A file changed on this branch may since have been deleted in the working tree.
  if [ -f "$file" ]; then
    FILES+=("$file")
  fi
done < <({
  if [ -n "$MERGE_BASE" ]; then
    git diff --name-only -z --diff-filter=d "$MERGE_BASE"...HEAD -- '*.tsx' '*.ts' '*.jsx' '*.js'
  fi
  if git rev-parse --verify --quiet HEAD >/dev/null; then
    git diff --name-only -z --diff-filter=d HEAD -- '*.tsx' '*.ts' '*.jsx' '*.js'
  else
    git diff --cached --name-only -z --diff-filter=d -- '*.tsx' '*.ts' '*.jsx' '*.js'
  fi
} | sort -zu)
if ((${#FILES[@]})); then
  printf '%s\n' "${FILES[@]}"
fi
```

## Grep checklist commands

The patterns from the checklist table in [SKILL.md](SKILL.md#grep-checklist), as one block:

```bash
if ((${#FILES[@]} == 0)); then
  echo "No changed source files — nothing to review"
else
  rg -n "canvas-kit-react/tokens|system\.space\.|mergeStyles\(" -- "${FILES[@]}"
  rg -n "\b(system|base|brand|component)\.(legacy|sana)\." -- "${FILES[@]}"
  rg -n "system\.color\.(text|icon)\." -- "${FILES[@]}"
  rg -n "system\.color\.bg\." -- "${FILES[@]}" | rg -v "bg\.(default|alt\.default)\b"
  rg -n "#[0-9a-fA-F]{3,8}\b" -- "${FILES[@]}"
  rg -n "<(Flex|Box|Grid|Stack|HStack|VStack)\b" -- "${FILES[@]}"
  rg -n '\b(padding|margin)\w*=["{]|\b(gap|rowGap|columnGap|depth|backgroundColor|background|border\w*|flexDirection|alignItems|justifyContent|display)=["{]' -- "${FILES[@]}"
  rg -n "createStyles\(|createStencil\(" -- "${FILES[@]}"
  rg -n "cs=\{\[" -- "${FILES[@]}"
  rg -n "data-whatinput|hideMouseFocus|mouseFocusBehavior" -- "${FILES[@]}"
  rg -n "placeholder=" -- "${FILES[@]}"
  rg -n "\bisDisabled\b" -- "${FILES[@]}"
  rg -n "<Menu\.Item\b[^>]*\bdisabled\b" -- "${FILES[@]}"
  rg -n "@workday/canvas-kit-react/(switch|radio|status-indicator)['\"]|@workday/canvas-kit-preview-react/side-panel['\"]" -- "${FILES[@]}"
fi
```

The `bg.*` filter drops a whole line, so a line holding both `bg.default` and a deprecated `bg.*`
token is missed — read `bg.default` hits if in doubt.

## Example report

```
## Canvas Kit Review — <branch/PR>

Version context: Canvas Kit <X> (current/older), tokens-web <Y>

### /sana-canvas-kit-styling
- src/Foo.tsx:42 — `<Flex gap="m">` (deprecated style prop) → createStyles + cs
- src/Bar.tsx:10 — createStencil called inside render → hoist to module scope

### /sana-canvas-kit-tokens
- src/Foo.tsx:18 — `system.color.bg.critical.default` (deprecated `bg.*`) → `system.color.brand.accent.critical`
- src/Foo.tsx:31 — `#d93025` raw hex → semantic token

### /sana-canvas-kit-accessibility
- src/Baz.tsx:55 — icon-only TertiaryButton with no aria-label/Tooltip

### /sana-canvas-kit-design-principles
- src/Form.tsx:70 — two PrimaryButtons in the same view
```
