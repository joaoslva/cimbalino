# certbot

HTTPS is pretty cool, and kinda needed in this day of age fiven the amount of funny actors around the Web/Internet that want to snoop around on your damn business. The thing is, to have HTTPS on the services I want to provide on my server I needed certificates for the domain. Getting them from a CA was out of question, my paygrade doesn't me allow to that so another solution was needed

Thankfully, there is `Let's Encrypt`! In a nutshell, it is a free, automated certificate authority that issues SSL certificates trusted by all major browsers and that is exactly what I needed. See more on the non-profit: https://letsencrypt.org/

Certbot, on its side, is a tool that automatically gets and renews free SSL certificates from Let's Encrypt, so all the work I needed to do was set it up and the certs would start raining. That couldn't be that hard, right?

Wrong! For starters, I had to open port 80 on my router for the ACME challenges, because some of my services were not proxied by Cloudflare, like the mail. Second, to validate the ownership of the domains that were proxied by Cloudflare I had tp install a plugin for certbot,  `python3-certbot-dns-cloudflare`, that with an API key you provide to it will create TXT records for the domains you want to create certs for and the ACME challenge will validate the ownership through them. The file where the API key must be was the only extra config I had to do and it goes to `/etc/letsencrypt/cloudflare.ini`

Finally, the command to get the certificate (in my case, the single certificate works for all of my domains) was the following:

```bash
sudo certbot certonly --dns-cloudflare \
  --dns-cloudflare-credentials /etc/letsencrypt/cloudflare.ini \
  --dns-cloudflare-propagation-seconds 60 \
  -d <domain-1> \
  -d <domain-2> ... \
  --email <email> \
  --agree-tos \
  --no-eff-email
```