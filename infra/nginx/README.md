# nginx

My beloved choice for a web server/reverse proxy! Or at least, the one I know how to properly work with. `nginx` manages all the incoming requests for all the subdomains I have and forwards them to the correct containers running the desired service, with the exception of the VPN and the Minecraft Server

Besides this, with `nginx` I'm doing more stuff like load balancing and hardening even more the security of my web-based services agains anoying scanners and botnets. All the configuration files plus files for the services being served by `nginx` are in the [/configs](/infra/nftables/configs/). Also, `nginx` works with `fail2ban`, since the latter uses the requests logs to look for suspicious activity, and also with `certbot` since this is the one providing the certificates to enable HTTPS

I will just put one of the sites configurations plus the others used for `nginx` itself there