# ddclient

This file documents the use of `ddclient` in my home server

## The problem

So a problem I faced practicaly immediatly was the fact that I have a ISP between my server and the rest of the world, and that comes with some obstacles that translate into more steps to have stuff properly configured

One of said problems is the fact that the IPv4 address given to my router is a dynamic IPv4, meaning it changes every so often. This means that the DNS A records I have will inevitably point to the wrong IP after a while, and that is not desired

Another thing that I'm still losing though power with is the fact that my ISP uses CG-NAT, which means, in a nutshell, that there is NAT on top of the NAT my router already does. Probably not a problem, but I'm still trying to understand if this adds aditional challenges to my setup

## The solution

`ddclient` is a super cool tool open source tool specifically designed for these challenges with dynamic IPs. Ihat automates the process of updating DNS records, since it handles fetching the new IPs and interacting with the DNS provider APIs on its own. Link for the project's repo: https://github.com/ddclient/ddclient

In my case, it was almost pretty straight forward to set it up. It can be easily installed with the `apt` command and the configuration process is supper simple with just one file required, plus an API key that I created like in 2 minutes using the Cloudflare DNS dashboard

See [/configs](/infra/ddclient/configs/) for more detail on the configuration, but be aware that all stuff related to my server will be replaced by placeholders, specialy my API key :smile:. That file just needs to go to the `/etc` folder and you are set