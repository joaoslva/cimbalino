# cimbalino :coffee:

In this repos I have everything I did on my home server. It is an ongoing project of mine to kill some spare time and do some fun experiments with an old PC I had laying around

## Cimbalino? What is that?

Short story, brace yourself. When I was thinking about what domain to purchase for my server, I was trying to keep it funny and Portuguese related

Amidst this brainstorm, a word I really like came to mind and I thought it was perfect for this purpose, `cimbalino`

And you might ask what this beautiful Portuguese word means? Well, it means "an espresso", but in Porto dialect. Pretty cool, right? Specially me being a college student, having my daily output not at all dependent on it!

If you don't believe me, here: https://en.wiktionary.org/wiki/cimbalino

## Repo structure

I have divided this repo into 4 parts, to help me visualize better everything that is happening in the server:

1. [/docs](/docs/) folder has some diagrams, architecture and network included, and some decision records for choices I made

2. [/hardware](/hardware/) folder details the specs of the server and also the Raspberry Pi I use as a remote switch

3. [/infra](/infra/) folder explains all the foundational components of the server that make ground for the services I have there, like nftables an so on

4. [/services](/services/) folder is where things running on top of infrastructue are described, like the mail server

5. [/src](/src/) folder has the source code for some of the services I use, the ones that it was me the one who implemented the code for them

6. [/running-configs](/running-configs/) folder has the configuration I actually use for each thing on my server, like a single point of reference. Not yet public here

## Disclaimer 
Feel free to do whatever you feel like with the contents of this repo - fork it, use for inspiration, honestly it is up to you. But a disclaimer, I'm not responsible for any problems that my configurations might bring to your home LAN. 

I mean, I believe everything is safe and sound, but you never know!

<br>

> PS: If your LAN gets breached, do tell me because mine might also have been without me realising :sweat_smile:

> PS, again: This repo is under the MIT License, check [LICENSE](/LICENSE) for more info on that
