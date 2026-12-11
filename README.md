# Vault Sistemas — Landing page

Site estático (HTML + CSS + JS puro, sem build). Basta servir a pasta.

```
index.html      página
style.css       estilos, animações e versão celular
script.js       portfólio, depoimentos, menu, WhatsApp
images/         fotos, prints e telas dos sistemas
deploy/         configuração do nginx
```

O número do WhatsApp fica no topo do `script.js` (`WA_NUMBER`).

## Publicar na VPS (nginx)

```bash
sudo mkdir -p /var/www/vaultsistemas
# copie os arquivos para /var/www/vaultsistemas (git clone ou SFTP)
sudo cp deploy/vaultsistemas.conf /etc/nginx/sites-available/vaultsistemas
sudo ln -s /etc/nginx/sites-available/vaultsistemas /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d vaultsistemas.online -d www.vaultsistemas.online
```
