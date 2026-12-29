
$content = Get-Content src/views/BranchesView.tsx -Raw

# Remove ALL_ENTRIES and branchColors
$content = $content -replace "const ALL_ENTRIES: Entry\[\] = \[\]THINKERS, \.\.\.SCHOOLS\]\;\r?\n\r?\nconst branchColors: Record<string, string> = \{\r?\n  meaning: ""var\(--accent-sage\)""\,\r?\n  ego: ""var\(--accent-amber\)""\,\r?\n  connection: ""var\(--accent-sage\)""\,\r?\n  mind: ""var\(--text-muted\)""\,\r?\n\}\;\r?\n", ""

# Remove unused data variable
$content = $content -replace "const \{ data \} = useLocalStorage\(\)\;", "const \{ \} = useLocalStorage\(\)"

# Remove unused branchLabels and branchDescriptions imports  
$content = $content -replace "import \{ AtlasIcon, branchLabels, branchDescriptions \} from ""\.\./components/Icons""\;", "import { AtlasIcon } from ""../components/Icons"";"

# Fix keyQuote -> quote
$content = $content -replace "school\.keyQuote", "school.quote"

# Remove unused idx parameter
$content = $content -replace "thinkers\.map\(\(thinker, idx\) => \(", "thinkers.map((thinker) => ("

Set-Content -Path src/views/BranchesView.tsx -Value $content -Encoding utf8
Write-Host "Done"

