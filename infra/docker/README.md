# Docker

Docker itself is pretty straightforward and there isn't much to say about it. Since I've started working as a researcher a year ago and handling deployments of our work, docker became a staple piece of software for me, that's why I could not use it

Docker, in a nutshell, is a tool that packages code and all its dependencies into an isolated container, leveraging system-level virtualization so it runs the same everywhere. And in case of the thing you have the containers getting compromised, theoriticaly and if everything is properly configured, your whole machine wont. More here: https://www.docker.com/

Docker itself has no special configurations, so this is just a simple READEM.md to say that, well, it is being used. How it is being used, you may ask? To deploy each service I have running in the server, excepting the VPN. The `docker-compose.yml` files that I use to orchestrate each one of the components is in their respective folder, under the [/services](/services/) folder