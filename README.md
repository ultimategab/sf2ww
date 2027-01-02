<h1 align="center">Street Fighter II - The World Warrior (World 910522)</h1>

<p align="center">
  <a href="https://ultimategab.github.io/sf2ww/"><strong>PLAY NOW!</strong></a>
  · <a href="#controls">Controls</a>
  · <a href="#move-list">Move List</a>
  · <a href="#hitboxes">Hitboxes</a>
  · <a href="#a-few-more-things">A Few More Things</a>
</p>

<p align="center">
  <a href="https://ultimategab.github.io/sf2ww/"><img src=".github/gameplay.png" width="672" alt="Ryu lands a high kick on Ken on the rooftop at sunset. A blue spark flashes at the point of impact."></a>
</p>

**Sup guys!** [@ultimategab](https://github.com/ultimategab) here 👋

So... That's my remake of the **Street Fighter II - The World Warrior** game using **Vanilla Javascript + HTML Canvas**.

It’s still a *work in progress*, and there are plenty more things to add. It’s not a perfect recreation of the original, but I’d say it’s pretty close, since it was created mainly just for *fun and learning*.

**Anyway, feel free to give it a try and have fun!**

<details>
<summary><strong>!! DISCLAIMER !!</strong></summary>

*Street Fighter II*, its characters, names, artwork, music, and other associated intellectual property belong to their respective rights holders.

I'm not claiming ownership of any of **CAPCOM's** intellectual property, and this project is not intended to generate revenue or be used for commercial purposes.

This is simply a **personal project** made for entertainment purposes, with no commercial intent whatsoever. All rights to the original game and its associated intellectual property remain with their respective owners.

</details>

## Controls

| Action | Player 1 | Player 2 |
|---|---|---|
| Coin / Start | <kbd>X</kbd> / <kbd>Z</kbd> | <kbd>Num 2</kbd> / <kbd>Num 1</kbd> |
| Walk left / right | <kbd>A</kbd> / <kbd>D</kbd> | <kbd>←</kbd> / <kbd>→</kbd> |
| Jump / crouch | <kbd>W</kbd> / <kbd>S</kbd> | <kbd>↑</kbd> / <kbd>↓</kbd> |
| Punch · light / medium / heavy | <kbd>U</kbd> <kbd>I</kbd> <kbd>O</kbd> | <kbd>Num 7</kbd> <kbd>Num 8</kbd> <kbd>Num 9</kbd> |
| Kick · light / medium / heavy | <kbd>J</kbd> <kbd>K</kbd> <kbd>L</kbd> | <kbd>Num 4</kbd> <kbd>Num 5</kbd> <kbd>Num 6</kbd> |

**Config controls in** [controls.js](src/config/controls.js).

<details>
<summary>Xbox &amp; PlayStation controls</summary>

These buttons can also be configured in [controls.js](src/config/controls.js).

| Action | Xbox | PlayStation |
|---|---|---|
| Coin / Start | View / Menu | Share or Create / Options |
| Punch · light / medium / heavy | X / Y / RB | □ / △ / R1 |
| Kick · light / medium / heavy | A / B / RT | ✕ / ○ / R2 |

</details>

## Move list

**P** means any punch. **K** means any kick. **L**, **M** and **H** stand for light, medium and heavy.

`+` means press together.

For diagonals, hold two directions at once. For example, for P1 ↘️ is **S + D** and ↙️ is **S + A**.

<details>
<summary><strong>Blanka</strong> · Rock Crush &amp; Bite</summary>

| Move | Input |
|---|---|
| Rock Crush | Close, ⬅️ or ➡️ + **MP** |
| Bite · hold | Right next to them, ⬅️ or ➡️ + **HP** |
| Electric Thunder | 10 quick taps on the same punch |
| Rolling Attack | Hold ⬅️ for 1½ s, release, then ➡️ + **P** |

</details>

<details>
<summary><strong>Chun-Li</strong> · Head Stomp, wall jump &amp; air throw</summary>

| Move | Input |
|---|---|
| Head Stomp | Above your opponent, ⬇️ + **MK** |
| Wall jump | Jump diagonally into a wall, then press away near the top |
| Ground throw | Close, ⬅️ or ➡️ + **MP** or **HP** |
| Air throw | When you're close and both in the air, ⬅️, ➡️ or ⬇️ + **MP** or **HP** |
| Lightning Kick | 10 quick taps on the same kick |
| Spinning Bird Kick | Hold ⬇️ for 1½ s, release, then ⬆️ + **K** |

</details>

<details>
<summary><strong>Dhalsim</strong> · Drill Head Butt, Drill Kick &amp; slides</summary>

| Move | Input |
|---|---|
| Drill Head Butt | Near the top of your jump, ⬇️ + **HP** |
| Drill Kick | Near the top of your jump, ⬇️ + **HK** |
| Slide | Far, ⬇️ + **LK**, **MK** or **HK** · Close, ⬇️ + **HK** |
| Head punches · hold | Close, ⬅️ or ➡️ + **MP** |
| Throw | Close, ⬅️ or ➡️ + **HP** |
| Yoga Fire | ⬇️ <span>↘</span>&#xFE0F; ➡️ + **P** |
| Yoga Flame | ⬅️ <span>↙</span>&#xFE0F; ⬇️ <span>↘</span>&#xFE0F; ➡️ + **P** |

</details>

<details>
<summary><strong>E. Honda</strong> · Knee Bash &amp; holds</summary>

| Move | Input |
|---|---|
| Knee Bash | Close, ⬅️ or ➡️ + **MK** |
| Throw | Close, ⬅️ or ➡️ + **MP** |
| Punch hold | Close, ⬅️ or ➡️ + **HP** |
| Kick hold | Close, ⬅️ or ➡️ + **HK** |
| Hundred Hand Slap | 8 quick taps on the same punch |
| Sumo Headbutt | Hold ⬅️ for 1½ s, release, then ➡️ + **P** |

</details>

<details>
<summary><strong>Guile</strong> · Knee Bazooka, Reverse Spin Kick &amp; air throws</summary>

| Move | Input |
|---|---|
| Knee Bazooka | Close, ⬅️ or ➡️ + **MK** |
| Reverse Spin Kick | Close, ⬅️ or ➡️ + **HK** |
| Shoulder Throw | Close, ⬅️ or ➡️ + **MP** |
| Suplex | Close, ⬅️ or ➡️ + **HP** |
| Punch air throw | When you're close and both in the air, ⬅️, ➡️ or ⬇️ + **MP** or **HP** |
| Kick air throw | When you're close and both in the air, ⬅️, ➡️ or ⬇️ + **MK** or **HK** |
| Sonic Boom | Hold ⬅️ for 1½ s, release, then ➡️ + **P** |
| Flash Kick | Hold ⬇️ for 1½ s, release, then ⬆️ + **K** |

</details>

<details>
<summary><strong>Ken</strong> · Shoulder Throw &amp; Long Rolling Throw</summary>

| Move | Input |
|---|---|
| Shoulder Throw | Close, ⬅️ or ➡️ + **MP** or **HP** |
| Long Rolling Throw | Close, ⬅️ or ➡️ + **MK** or **HK** |
| Hadoken | ⬇️ <span>↘</span>&#xFE0F; ➡️ + **P** |
| Shoryuken | Take a small step forward, then ⬇️ <span>↘</span>&#xFE0F; + **P** |
| Tatsumaki Senpukyaku | ⬇️ <span>↙</span>&#xFE0F; ⬅️ + **K** |

</details>

<details>
<summary><strong>Ryu</strong> · Shoulder Throw &amp; Rolling Throw</summary>

| Move | Input |
|---|---|
| Shoulder Throw | Close, ⬅️ or ➡️ + **MP** or **HP** |
| Rolling Throw | Close, ⬅️ or ➡️ + **MK** or **HK** |
| Hadoken | ⬇️ <span>↘</span>&#xFE0F; ➡️ + **P** |
| Shoryuken | Take a small step forward, then ⬇️ <span>↘</span>&#xFE0F; + **P** |
| Tatsumaki Senpukyaku | ⬇️ <span>↙</span>&#xFE0F; ⬅️ + **K** |

</details>

<details>
<summary><strong>Zangief</strong> · Head Butt, Flying Body Attack &amp; Spinning Piledriver</summary>

| Move | Input |
|---|---|
| Head Butt | Straight jump, keep holding ⬆️ and tap **MP** or **HP** |
| Flying Body Attack | Jump diagonally, then ⬇️ + **HP** |
| Piledriver | Right next to them, ⬅️ or ➡️ + **MP** |
| Suplex | Right next to them, ⬅️ or ➡️ + **HP** |
| Power Slam | Close, ⬅️ or ➡️ + **MK** |
| Back Breaker | Close, ⬅️ or ➡️ + **HK** |
| Crouching throws | Right next to them, ⬇️ + **MP** or **HP** |
| Head Crush · hold | Take a small step back, then ⬅️ or ➡️ + **MP** |
| Standing hold | Take a small step back, then ⬅️ or ➡️ + **HP** |
| Crouching hold | Take a small step back, then ⬇️ + **MP** or **HP** |
| Double Lariat | **LP** + **MP** + **HP** |
| Spinning Piledriver | Close, ➡️ ⬇️ ⬅️ ⬆️ + **P** |

</details>

<details>
<summary>How close is “close”?</summary>

The game measures the horizontal distance between the fighters' anchor points. Find your attack in your row, then add your opponent's width. That's the cutoff in pixels for the close version. The three numbers in each group go **light / medium / heavy**. A dash means there's no close version.

| Fighter | Width | Punches | Kicks |
|---|---:|---|---|
| Blanka | 53 | 40 / 40 / 40 | 43 / 46 / 50 |
| Chun-Li | 36 | 20 / 35 / 40 | 35 / 40 / 40 |
| Dhalsim | 40 | 51 / 48 / 60 | 51 / 56 / 66 |
| E. Honda | 56 | — / — / — | 57 / 70 / 70 |
| Guile | 40 | 19 / 39 / 60 | — / 37 / 39 |
| Ken | 40 | 25 / 31 / 41 | 0 / 0 / 40 |
| Ryu | 40 | 25 / 31 / 41 | 0 / 0 / 40 |
| Zangief | 46 | 40 / — / — | 32 / 56 / 56 |

For example, Ryu's standing HK switches at **80 px** against Ken (40 + 40). A zero still counts. Ryu's LK switches at **40 px** against Ken.

Dhalsim's crouching LP, MP, LK and MK add 47, 47, 50 and 60 px. For the directional attacks, Rock Crush and Knee Bash add 96, Knee Bazooka adds 50 and Reverse Spin Kick adds 70.

Zangief's punch throws add 40 px. His holds take over beyond that, up to 56 px. His kick throws add 48 px. Throws also need the right boxes to overlap, and both fighters need to be airborne for an air throw.

</details>

## Hitboxes

How Guile can miss a sweep when Zangief's right on top of him? Take a look at the red box around Guile's boot.

<p align="center">
  <a href=".github/hitboxes-sweep.png"><img src=".github/hitboxes-sweep.png" width="48%" alt="Guile sweeps under Zangief's Flying Body Attack. Neither red box touches the other fighter's blue boxes."></a>
  <a href=".github/hitboxes-block.png"><img src=".github/hitboxes-block.png" width="48%" alt="Dhalsim's extended heavy punch reaches Chun-Li's blue boxes as she blocks low."></a>
</p>

**On the left**, both attacks are active, but neither red box touches the other fighter's blue boxes yet. **On the right**, Dhalsim's punch reaches Chun-Li. She's holding down and back, so she blocks it.

To see this in your own match, set `ENABLE_DEBUG` to `true` in [game.js](src/constants/game.js) and reload the page. Click any of these screenshots for a closer look.

| Color | Box | What it does |
|---|---|---|
| 🟩 Green | **Pushbox** | Keeps the fighters from walking through each other. |
| 🟦 Blue | **Hurtbox** | Shows where a hit can land. The head, body and feet each get their own box. |
| 🟥 Red | **Hitbox** | Shows how far an attack reaches on its active frames. |
| ⬜ White | **Throwable box** | Marks the area an opponent can grab. It disappears when the fighter can't be grabbed. |
| 🟨&nbsp;Yellow | **Throw box** | Shows the attacker's reach when a throw or hold connects. |

**What about grabs?** Here's E. Honda going for a punch hold with **→ + HP**. These shots are just *one frame apart*.

<p align="center">
  <a href=".github/hitboxes-before-grab.png"><img src=".github/hitboxes-before-grab.png" width="48%" alt="E. Honda and Blanka stand close together in the bathhouse. Both white throwable boxes are visible."></a>
  <a href=".github/hitboxes-grab.png"><img src=".github/hitboxes-grab.png" width="48%" alt="One frame later, Honda grabs Blanka. The yellow outline shows Honda's reach and Blanka's white box is gone."></a>
</p>

Look at the white rectangle around Blanka's legs in the first shot. Honda's yellow box reaches into that space. By the time you see it in the second shot, he's already got Blanka

<details>
<summary>🔍 How do the boxes line up with the sprites?</summary>

I used [the hitbox script for MAME-rr](https://github.com/Jesuszilla/mame-rr-scripts/blob/master/sf2-hitboxes.lua) to see the arcade boxes in motion and [SuperCombo](https://wiki.supercombo.gg/w/Street_Fighter_2:_The_World_Warrior) to check individual moves.

The little white **+** marks each fighter's anchor point. [Fighter.js](src/entities/fighters/Fighter.js) reads the pushbox, hurtboxes and hitbox from the current entry in `this.frames`. The [collision helpers](src/utils/collisions.js) position them relative to that anchor and flip them when the fighter turns around.

For a grab, the game looks up the move in `this.throwMoves`, checks the input and range, then tests the attacker's throw box against the opponent's throwable box. Air throws also need both fighters off the ground. [fighterDebug.js](src/utils/fighterDebug.js) draws the outlines you see above.

</details>

## A Few More Things

- **Keys and controllers** — Edit [controls.js](src/config/controls.js).
- **Stage** — Set `FORCE_SELECTED_STAGE` a `FighterId` in [stage.js](src/constants/stage.js) to always play in that fighter specific stage. Leave it `undefined` to go back to random selection.
- **Clean screen** — `ENABLE_DEBUG` to `false` or `true` in [game.js](src/constants/game.js) hide or show the boxes and FPS counter, like in the screenshot.
- **Aspect ratio** — It's possible to change the game aspect ratio `.game-screen` in [style.css](style.css).

## Credits

- **Where I started** — It all started when I saw a video from [Shezzor's Dev Corner](https://www.youtube.com/playlist?list=PLf9yt-2olqyLxr-vouWl-qk4toUfjF2LC) on YouTube, which taught how to create a remake of the game using JavaScript — `all credit goes to him`. Since I was already somewhat familiar with the language, I thought that idea was fantastic and started watching his videos. I found the whole thing amazing! — `... Then, he stopped making videos 😀`. So, I decided to finish the game on my own to see how far I could take it, and this is the result. Hope you guys enjoy it!.
- **Sprites** — I got my first sprite sheets from [Sprite Database](https://spritedatabase.net/game/632) and [The Spriters Resource](https://www.spriters-resource.com/arcade/streetfighter2/). But I later decided to rip the eight fighter sheets from *World 910522* BY MYSELF (* sigh *, what did I do...) using [WinKawaks](https://www.winkawaks.org/downloads.htm) and [GraphicsGale](https://graphicsgale.com/us/download).
- **Audio references** — [The Sounds Resource](https://sounds.spriters-resource.com/arcade/streetfighter2/) and [the soundtrack on KHInsider](https://downloads.khinsider.com/game-soundtracks/album/street-fighter-ii-the-definitive-soundtrack).
- **Frame data and hitboxes** — [SuperCombo](https://wiki.supercombo.gg/w/Street_Fighter_2:_The_World_Warrior), [ComboVid](https://combovid.com/?p=956) and [the MAME-rr hitbox script](https://github.com/Jesuszilla/mame-rr-scripts/blob/master/sf2-hitboxes.lua).
- **Controls** — [Toptal keycodes](https://www.toptal.com/developers/keycode/tab) and [Gamepad tester](https://hardwaretester.com/gamepad)
- **Understading how the game works** — [FABIEN SANGLARD'S WEBSITE](https://fabiensanglard.net/sf2_sheets/).

*This is an **unofficial, noncommercial fan project** I made for fun and to learn. **Street Fighter II**, its characters, artwork, music and other game assets belong to **CAPCOM** and their respective rights holders.*
