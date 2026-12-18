<#
.SYNOPSIS
PowerShell runner for standalone skill repository vn-don-khieu-nai-kien-nghi-hanh-chinh.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/vn-don-khieu-nai-kien-nghi-hanh-chinh'
)

$ErrorActionPreference = 'Stop'
$SkillId = '507'
$SkillSlug = 'vn-don-khieu-nai-kien-nghi-hanh-chinh'
$RepoUrl = 'https://github.com/vbc-official/vn-don-khieu-nai-kien-nghi-hanh-chinh.git'

$RequiredInputs = @(
    @{ Field = 'Đối tượng bị khiếu nại/kiến nghị'; Detail = 'Số, ngày quyết định hành chính hoặc mô tả hành vi hành chính.' },
    @{ Field = 'Thời điểm nhận thông báo'; Detail = 'Ngày nhận được quyết định để tính thời hiệu 90 ngày.' },
    @{ Field = 'Yêu cầu cụ thể & Chứng cứ'; Detail = 'Đề nghị hủy bỏ/sửa đổi quyết định hoặc giải quyết quyền lợi hợp pháp.' }
)
$Checklist = @(
    'Đơn kiến nghị/khiếu nại chuẩn thể thức và đủ yếu tố thụ lý',
    'Hồ sơ tài liệu chứng cứ kèm theo đánh số thứ tự'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Soạn thảo Đơn Kiến nghị, Phản ánh và Khiếu nại Hành chính Đúng Trình tự Luật Khiếu nại'
            Category = 'Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
