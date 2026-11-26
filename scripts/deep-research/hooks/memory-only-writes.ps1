# Lets a read-only agent with `memory: project` write ONLY inside .claude/agent-memory/ (its memory folder).
# Blocks Edit/Write anywhere else and anything that looks like a secret. Exit 2 = block, 0 = allow.
$raw = [Console]::In.ReadToEnd()
try { $j = $raw | ConvertFrom-Json } catch { exit 0 }
$path = "$($j.tool_input.file_path)" -replace '\\', '/'
$content = "$($j.tool_input.content) $($j.tool_input.new_string)"
if ([string]::IsNullOrWhiteSpace($path)) { exit 0 }
if ($path -notmatch '(?i)(^|/)\.claude/agent-memory/[^/]+/[^/]+\.md$' -or $path -match '\.\./') {
    [Console]::Error.WriteLine("Blocked: this agent is read-only; it may only write .md files in its .claude/agent-memory/<name>/ folder.")
    exit 2
}
if ($content -match 'sk-[A-Za-z0-9_-]{20,}|eyJ[A-Za-z0-9_-]{20,}|AKIA[0-9A-Z]{12,}|xox[bp]-[A-Za-z0-9-]{10,}') {
    [Console]::Error.WriteLine("Blocked: memory must not contain secrets.")
    exit 2
}
exit 0
