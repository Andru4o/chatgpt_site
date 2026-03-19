# Готовый деплой в Yandex Cloud

## Что уже подготовлено
- `Dockerfile` — сборка приложения
- `docker-compose.yml` — запуск контейнера на порту 80
- `deploy.sh` — установка Docker и запуск проекта

## Самый быстрый способ

### 1. Создайте VM в Yandex Cloud
Рекомендуемые параметры:
- Ubuntu 24.04 LTS
- 2 vCPU
- 2 GB RAM
- 20 GB disk
- Public IP

### 2. Откройте входящий трафик
Если используете отдельную security group, разрешите TCP-порты:
- `22` для SSH
- `80` для сайта
- `443` только если потом будете ставить HTTPS

### 3. Подключитесь к серверу
```bash
ssh ubuntu@YOUR_SERVER_IP
```

### 4. Загрузите архив на сервер
С локального компьютера:
```bash
scp chatgpt-simple-site-deploy-ready.zip ubuntu@YOUR_SERVER_IP:/home/ubuntu/
```

### 5. Распакуйте проект
На сервере:
```bash
sudo apt update && sudo apt install -y unzip
unzip chatgpt-simple-site-deploy-ready.zip
cd chatgpt-simple-site
```

### 6. Создайте `.env`
```bash
cp .env.example .env
nano .env
```
Впишите:
```env
OPENAI_API_KEY=sk-...
PORT=3000
MODEL=gpt-5-mini
```

### 7. Запустите деплой
```bash
chmod +x deploy.sh
./deploy.sh
```

### 8. Откройте сайт
В браузере:
```text
http://YOUR_SERVER_IP
```

## Полезные команды
Проверить контейнеры:
```bash
sudo docker compose ps
```

Посмотреть логи:
```bash
sudo docker compose logs -f
```

Перезапустить после изменений:
```bash
sudo docker compose up -d --build
```

Остановить:
```bash
sudo docker compose down
```

## HTTPS и домен
На первом шаге можно работать без домена по HTTP. Если захотите, следующим сообщением я дам готовую конфигурацию под:
- домен
- HTTPS
- Nginx
- автоперезапуск
