# [Quibby](https://quibby.fun/)

Six free party games for one shared phone. Each includes printable cards, a timer, scoring and a worked example.

![Three Quibby characters celebrating a game night](../social.png)

## Choose a game by group size

| Group | Try | First move |
| --- | --- | --- |
| Two | [Same Wavelength](https://quibby.fun/same-wavelength/) | Say the same answer on the count of three. |
| Three | [Pitch Switch](https://quibby.fun/pitch-switch/) | Sell a strange invention to an unlikely customer. |
| Four or more | [Silent Chaos](https://quibby.fun/silent-chaos/) | Act out a character and an action at once. |
| Five | [Five-player scorecard](https://quibby.fun/charades-for-five/) | Rotate partners so each pair plays once. |
| Four to six | [Reverse charades](https://quibby.fun/reverse-charades/) | Draw a scene or print 18 cards for the group. |

For smaller rooms, try [18 seated charades prompts](https://quibby.fun/seated-charades/). For an odd group, use the [three-person rotation](https://quibby.fun/charades-for-three/).

## Short rounds

- [Name five things in 15 seconds](https://quibby.fun/name-five-things/) includes 18 prompts and hidden example answers.
- [30-second debate topics](https://quibby.fun/30-second-debate/) includes 12 motions, two sides and a judge’s scorecard.

## Run locally

Serve this repository as static files with `python -m http.server 8000` and open http://localhost:8000/. The game logic lives in `app.js`. Each game page holds its own prompt data. Scores reset on reload.
