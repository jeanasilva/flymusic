#!/usr/bin/env bash
set -Eeuo pipefail

DOMAIN="${DOMAIN:-flymusic.jeansilva.dev.br}"
APP_DIR="${APP_DIR:-/opt/flymusic}"
REPO_URL="${REPO_URL:-https://github.com/jeanasilva/flymusic.git}"
BRANCH="${BRANCH:-main}"
ENV_FILE="$APP_DIR/.deploy.env"

log() { printf '\n[%s] %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$*"; }

if [[ $EUID -ne 0 ]]; then
  echo "Execute como root." >&2
  exit 1
fi

for cmd in git docker curl ss; do
  command -v "$cmd" >/dev/null 2>&1 || { echo "Comando obrigatório ausente: $cmd" >&2; exit 1; }
done

docker compose version >/dev/null 2>&1 || { echo "Docker Compose v2 não encontrado." >&2; exit 1; }

log "Sincronizando código sem tocar nos demais projetos"
mkdir -p "$(dirname "$APP_DIR")"
if [[ -d "$APP_DIR/.git" ]]; then
  git -C "$APP_DIR" fetch origin "$BRANCH"
  git -C "$APP_DIR" checkout "$BRANCH"
  git -C "$APP_DIR" reset --hard "origin/$BRANCH"
else
  git clone --branch "$BRANCH" --single-branch "$REPO_URL" "$APP_DIR"
fi

cd "$APP_DIR"

if [[ -f "$ENV_FILE" ]]; then
  # shellcheck disable=SC1090
  source "$ENV_FILE"
fi

if [[ -z "${FLYMUSIC_PORT:-}" ]]; then
  for candidate in $(seq 32100 32149); do
    if ! ss -H -ltn "sport = :$candidate" | grep -q .; then
      FLYMUSIC_PORT="$candidate"
      break
    fi
  done
fi

if [[ -z "${FLYMUSIC_PORT:-}" ]]; then
  echo "Não encontrei porta livre entre 32100 e 32149." >&2
  exit 1
fi

printf 'FLYMUSIC_PORT=%s\n' "$FLYMUSIC_PORT" > "$ENV_FILE"
chmod 600 "$ENV_FILE"

log "Subindo FlyMusic em 127.0.0.1:${FLYMUSIC_PORT}"
docker compose --env-file "$ENV_FILE" -f docker-compose.prod.yml up -d --build --remove-orphans

log "Validando container"
for _ in $(seq 1 30); do
  if curl -fsS "http://127.0.0.1:${FLYMUSIC_PORT}/" >/dev/null; then
    break
  fi
  sleep 2
done
curl -fsS "http://127.0.0.1:${FLYMUSIC_PORT}/" >/dev/null

docker compose --env-file "$ENV_FILE" -f docker-compose.prod.yml ps

if command -v nginx >/dev/null 2>&1; then
  log "Configurando virtual host Nginx exclusivo para ${DOMAIN}"
  NGINX_AVAILABLE="/etc/nginx/sites-available"
  NGINX_ENABLED="/etc/nginx/sites-enabled"
  if [[ -d "$NGINX_AVAILABLE" && -d "$NGINX_ENABLED" ]]; then
    CONF="$NGINX_AVAILABLE/$DOMAIN"
    cat > "$CONF" <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN};

    location / {
        proxy_pass http://127.0.0.1:${FLYMUSIC_PORT};
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_read_timeout 60s;
    }
}
EOF
    ln -sfn "$CONF" "$NGINX_ENABLED/$DOMAIN"
    nginx -t
    systemctl reload nginx
  else
    echo "Nginx encontrado, mas layout sites-available/sites-enabled não existe; proxy não alterado." >&2
  fi
else
  echo "Nginx não encontrado; aplicação ficou disponível somente em 127.0.0.1:${FLYMUSIC_PORT}." >&2
fi

log "Deploy concluído"
echo "Domínio: $DOMAIN"
echo "Container: flymusic"
echo "Backend local: http://127.0.0.1:${FLYMUSIC_PORT}"
