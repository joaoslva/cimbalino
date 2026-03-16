# fail2ban

Once upon a time, I was working on a deployment for my work, throwing some stuff into one of our machines and while I had the logs open by chance, a sudden huge flow of requests started coming. But not a normal flow, no, the machine was being bombarded by request and I didn't know what was happening

Well, after some research I came to know that Botnets are thing and they'll start snooping around anything that is exposed to the internet almost imediatly after said thing is working. Obviously I did not want all of that traffic hitting nginx, so I looked for a solution

That's when I found `fail2ban`, a really awesome tool that automates banning IPs at the machine firewall level. It does so by inspecting logs, in this case the logs that `nginx` produces and looks for suspicious stuff that match the ban specs in its configuration

Using `fail2ban` is pretty staright forward. Installing it can be done with `apt` and the config itself is not that complicated. All the files I added besides the cdefault configuration that comes with it are under the [/configs](/infra/fail2ban/configs/). These files are heavily inspired by the challenges and solutions I developed in my work. 

If you want to see more about the `fail2ban` project: https://github.com/fail2ban/fail2ban