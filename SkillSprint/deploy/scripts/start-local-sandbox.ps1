$ErrorActionPreference = "Stop"

$root = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$composeFile = Join-Path $root "infra/judge0/docker-compose.yml"
$envFile = Join-Path $root "infra/judge0/.env"

if (-not (Test-Path $composeFile)) {
  throw "Cannot find compose file: $composeFile"
}
if (-not (Test-Path $envFile)) {
  throw "Cannot find env file: $envFile"
}

function Wait-ForDocker {
  $deadline = (Get-Date).AddMinutes(2)
  while ((Get-Date) -lt $deadline) {
    docker info *> $null
    if ($LASTEXITCODE -eq 0) {
      return $true
    }
    Start-Sleep -Seconds 4
  }
  return $false
}

docker info *> $null
if ($LASTEXITCODE -ne 0) {
  $dockerDesktop = "C:\Program Files\Docker\Docker\Docker Desktop.exe"
  if (Test-Path $dockerDesktop) {
    Write-Host "Starting Docker Desktop..."
    Start-Process -FilePath $dockerDesktop | Out-Null
  } else {
    throw "Docker daemon is not reachable and Docker Desktop was not found at '$dockerDesktop'."
  }
}

if (-not (Wait-ForDocker)) {
  throw "Docker daemon is not ready. Open Docker Desktop and retry."
}

Write-Host "Bringing up Judge0 stack..."
docker compose --env-file $envFile -f $composeFile up -d | Out-Host

$tokenLine = Get-Content $envFile | Where-Object { $_ -match "^JUDGE_AUTH_TOKEN=" } | Select-Object -First 1
$token = ""
if ($tokenLine) {
  $token = ($tokenLine -split "=", 2)[1].Trim()
}

Write-Host "Waiting for Judge0 readiness..."
$ready = $false
$deadline = (Get-Date).AddMinutes(2)
while ((Get-Date) -lt $deadline) {
  try {
    $headers = @{}
    if ($token) {
      $headers["X-Auth-Token"] = $token
    }
    $res = Invoke-WebRequest -Uri "http://localhost:2358/languages" -Headers $headers -UseBasicParsing -TimeoutSec 10
    if ($res.StatusCode -eq 200) {
      $ready = $true
      break
    }
  } catch {
    # Keep polling until timeout.
  }
  Start-Sleep -Seconds 3
}

if (-not $ready) {
  throw "Judge0 did not become ready in time. Check: docker compose -f infra/judge0/docker-compose.yml logs --tail=120"
}

Write-Host "Sandbox is ready at http://localhost:2358"
