@echo off
title Tuan Hao Ban Hang - cai tien ich
set "THBH_TEP=%~f0"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$t=[IO.File]::ReadAllText($env:THBH_TEP,[Text.Encoding]::UTF8);Invoke-Expression $t.Substring($t.IndexOf('#'+'#BATDAU'))"
set THBH_LOI=%errorlevel%
echo.
if not defined THBH_THU pause
exit /b %THBH_LOI%
##BATDAU
$CapNhat = @'
# Tuấn Hào Bán Hàng: tải bản tiện ích mới từ tuanhaonhadat.github.io, kiểm tra mã rồi chép vào thư mục tiện ích. Không đụng tới tệp nào khác.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$Web = 'https://tuanhaonhadat.github.io/tien-ich-ban-hang/'
$Goc = Split-Path -Parent $MyInvocation.MyCommand.Path
$Dich = Join-Path $Goc 'tien-ich'
$NhatKy = Join-Path $Goc 'nhat-ky.txt'
function Ghi($c) { Add-Content -LiteralPath $NhatKy -Value ((Get-Date -Format 'dd/MM/yyyy HH:mm') + '  ' + $c) -Encoding UTF8 }
function Ban($thuMuc) { try { [version]((Get-Content -LiteralPath (Join-Path $thuMuc 'manifest.json') -Raw -Encoding UTF8 | ConvertFrom-Json).version) } catch { [version]'0.0.0' } }
$khoa = New-Object Threading.Mutex($false, 'Local\TuanHaoBanHang')
try { $duoc = $khoa.WaitOne(0) } catch [Threading.AbandonedMutexException] { $duoc = $true }
if (-not $duoc) { exit 0 }
$Tam = Join-Path $Goc 'tam'
try {
  $moi = Invoke-RestMethod -Uri ($Web + 'ban.json?t=' + [DateTime]::UtcNow.Ticks) -UseBasicParsing -TimeoutSec 30
  if ([string]$moi.ban -notmatch '^\d+\.\d+\.\d+$' -or [string]$moi.sha256 -notmatch '^[0-9a-f]{64}$') { throw 'Thông tin phiên bản không hợp lệ.' }
  if ((Ban $Dich) -ge [version]$moi.ban) { exit 0 }
  if (Test-Path -LiteralPath $Tam) { Remove-Item -LiteralPath $Tam -Recurse -Force }
  New-Item -ItemType Directory -Force -Path $Tam, $Dich | Out-Null
  $zip = Join-Path $Tam 'goi.zip'
  Invoke-WebRequest -Uri ($Web + 'tien-ich-' + $moi.ban + '.zip') -OutFile $zip -UseBasicParsing -TimeoutSec 120
  if ((Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash.ToLower() -ne $moi.sha256) { throw 'Tệp tải về sai mã kiểm tra, không chép.' }
  $giai = Join-Path $Tam 'giai'
  Expand-Archive -LiteralPath $zip -DestinationPath $giai -Force
  if ((Ban $giai) -ne [version]$moi.ban) { throw 'Gói tải về không đúng phiên bản.' }
  Get-ChildItem -LiteralPath $giai -File | Where-Object { $_.Name -ne 'manifest.json' } | ForEach-Object { Copy-Item -LiteralPath $_.FullName -Destination $Dich -Force }
  Copy-Item -LiteralPath (Join-Path $giai 'manifest.json') -Destination $Dich -Force   # chép sau cùng: tiện ích chỉ nạp lại khi đã đủ tệp
  Ghi ('Đã cập nhật lên bản ' + $moi.ban)
} catch { Ghi ('Lỗi: ' + $_.Exception.Message); exit 1 }
finally { if (Test-Path -LiteralPath $Tam) { Remove-Item -LiteralPath $Tam -Recurse -Force -ErrorAction SilentlyContinue }; $khoa.ReleaseMutex(); $khoa.Dispose() }

'@
$ErrorActionPreference = 'Stop'
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8 } catch {}
$Goc = if ($env:THBH_GOC) { $env:THBH_GOC } else { Join-Path $env:USERPROFILE 'TuanHaoBanHang' }
$Dich = Join-Path $Goc 'tien-ich'
Write-Host ''
Write-Host '=== Tuấn Hào Bán Hàng: cài tiện ích ===' -ForegroundColor Cyan
try {
  New-Item -ItemType Directory -Force -Path $Goc | Out-Null
  $cn = Join-Path $Goc 'cap-nhat.ps1'
  [IO.File]::WriteAllText($cn, $CapNhat, (New-Object Text.UTF8Encoding($true)))
  Write-Host 'Đang tải tiện ích...'
  $p = Start-Process powershell.exe -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ('"' + $cn + '"') -Wait -PassThru -WindowStyle Hidden
  if ($p.ExitCode -ne 0 -or -not (Test-Path -LiteralPath (Join-Path $Dich 'manifest.json'))) { throw ('Chưa tải được. ' + (Get-Content -LiteralPath (Join-Path $Goc 'nhat-ky.txt') -Encoding UTF8 -Tail 1 -ErrorAction SilentlyContinue)) }
  $ban = (Get-Content -LiteralPath (Join-Path $Dich 'manifest.json') -Raw -Encoding UTF8 | ConvertFrom-Json).version
  Write-Host ('Đã tải bản ' + $ban + ' vào ' + $Dich) -ForegroundColor Green
  if (-not $env:THBH_THU) {
    $lenh = '--headless powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + $cn + '"'
    $viec = New-ScheduledTaskAction -Execute (Join-Path $env:WINDIR 'System32\conhost.exe') -Argument $lenh
    $gio = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(5) -RepetitionInterval (New-TimeSpan -Minutes 30)
    $dat = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Minutes 5) -MultipleInstances IgnoreNew
    Register-ScheduledTask -TaskName 'Tuan Hao Ban Hang - tu cap nhat' -Action $viec -Trigger $gio -Settings $dat -Description 'Mỗi 30 phút xem có bản tiện ích mới trên tuanhaonhadat.github.io thì tải về.' -Force | Out-Null
    Write-Host 'Đã đặt lịch tự cập nhật mỗi 30 phút.' -ForegroundColor Green
    try { Set-Clipboard -Value $Dich } catch {}
    Start-Process explorer.exe ('"' + $Dich + '"')
  }
  Write-Host ''
  Write-Host 'VIỆC CUỐI, chỉ làm một lần:' -ForegroundColor Yellow
  Write-Host '  1. Mở Chrome, gõ vào thanh địa chỉ:  chrome://extensions'
  Write-Host '  2. Bật "Chế độ dành cho nhà phát triển" ở góc trên bên phải.'
  Write-Host '  3. Bấm "Tải tiện ích đã giải nén", dán đường dẫn này rồi bấm Chọn thư mục:'
  Write-Host ('       ' + $Dich) -ForegroundColor Cyan
  Write-Host '     (đường dẫn đã được chép sẵn, chỉ cần bấm Ctrl+V)'
  Write-Host ''
  Write-Host 'Từ lần sau tiện ích tự cập nhật. Đừng xóa hay dời thư mục trên.'
} catch { Write-Host ('LỖI: ' + $_.Exception.Message) -ForegroundColor Red; Write-Host 'Chụp màn hình này gửi Tuấn Hào.'; if ($env:THBH_THU) { exit 1 } }
