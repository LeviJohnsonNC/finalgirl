# L’Armes Abbey photographs

The built-in image generator produced original period photographs from the supplied setting and card descriptions. The portraits illustrate the three adult roles. The people, architecture and props in these photographs are interpretations. No scans or replacements for the film cover are included.

| Generated source | Exports and reading order |
| --- | --- |
| `exec-78152cfb-89eb-4e88-9af9-4e1128f5f119.png` | Exterior at the top, then Sanctuary, Donkey in the Cloister and Dormitory. Exterior supplies the 1024×380 location banner and neutral unknown state, 570×380 identity and casting thumbnail. Three 606×370 film stills under `loaders/film/l-armes-abbey` in that order. Rules reuses still 02. |
| `exec-9bddbec5-e4bc-4e5c-b0e2-2ef20570d384.png` | Cloister exposures top to bottom. Export 1106×248 from x=8 at y=7, 289, 573, 862, 1149. Files malice-0 to malice-4 represent zero, 1–4, 5–9, 10–13 and 14 tokens. Center bottom crop keeps the fountain in view. The thresholds only change the picture. |
| `exec-b94ec6a6-4e39-4345-bc1e-c597f97ee59c.png` | Rows for Damian, Quebecer and Abbess. Present, saved and killed from left to right. 504×330 crops from (4 + 512 × column, 5 + 341 × row), starting at zero. Inactive and left use the dimmed present portrait. |
| `exec-5dde5529-130c-4541-94ea-dc72f6779eba.png` | Two columns in four rows. Mass and Crocodile, Chain and Sins, Greed and Sloth, Envy and Wrath. 500×370 crops from (6 + 512 × column, 6 + 384 × row). Sins doubles as the Repentance reminder. |

The banner, portraits and effects use centered focal points. Play tiles use 16:10 crops. Run `npm run check:assets` to check the 160 KiB ceiling, WebP dimensions and uniqueness. The [import record](../../../../../docs/imports/larmes-abbey.md) covers rules and verification.

## Export sizes and SHA-256

```text
ac0f10f9a3cbd2afc3d92e8bf2f73f341447feed7dff31972fc3343908f11b5e 22366 casting-thumbnails/locations/ai/larmes-abbey.webp
bfd1180f4022b6aa21c2a8f929280a02897bfcdd33cabf24fbe1ec64a7d07be0 29200 loaders/film/l-armes-abbey/l-armes-abbey-01.webp
87d984b2a014664dc768e67024367f3b26cc29d8af670c9432e6a99b1a97701b 49108 loaders/film/l-armes-abbey/l-armes-abbey-02.webp
59867b8e01c3e0001c4aeede6d55080b822f305d0775a3a3ca29d21331b08761 28972 loaders/film/l-armes-abbey/l-armes-abbey-03.webp
618d1864d75e7c67bcd993dabc873c5fbc1d2e5d47d1935da29666df9d11bafb 351808 locations/ai/larmes-abbey.png
55847bfbe22ce427956a829e2d92336a3a14ed0c19fb22f120e397bb4973a430 61258 play/banners/larmes-abbey.webp
9c3a719f266d5c2a6884de090fb3c6147a9d0826278cb37ba971d6e9f04cc948 20744 play/photos/abbey/abbess-killed.webp
d63cd02ada9bcd0a142a51e22ad513f121ed3455f6d28c7e0bb13653b1942640 30158 play/photos/abbey/abbess-saved.webp
4b16f145fbc9035bb2ccaf61321a316e9aed483b0a392a83e4e3bb28b3ab8564 14972 play/photos/abbey/abbess.webp
5f8d86c2edf9d799b9cedb38bb51afe708333f6e8c0432365b97ce1a45369fda 38704 play/photos/abbey/chain.webp
e748d29a87f32535c0ebd444402b143a889f103b67954378c9554f2fca42303f 46156 play/photos/abbey/crocodile.webp
5669e2da37618fba1687c2685b3d053575f1df504d9c93d47c75776d9d165c21 19926 play/photos/abbey/damian-killed.webp
587477a54bf748978854587474f3040d66b9a97355d297c2359e62ae204d3cb2 30400 play/photos/abbey/damian-saved.webp
1d45b04b725fd489293a53fae7a145cdbe93505439aef86ee7dca5e83977c19b 16176 play/photos/abbey/damian.webp
972eb2453f3e14494b5a758607a79f4a2d4acab59edfa521c27ac13550afef21 51246 play/photos/abbey/envy.webp
6279c7f8ca6d1df2489ecd1e401d961d3a8abb91be925e9c4369e391e3c62f13 50438 play/photos/abbey/greed.webp
bde53c8fcb85b55eb6419aaf4c2d701e9969d55a216bb439e2ec2444a0d2ae5c 45560 play/photos/abbey/malice-0.webp
d2971a510d4293057343311a5345a7990a83df9fea29989dc5b57c58390a9555 60194 play/photos/abbey/malice-1.webp
730f92cf841bfc38ecbe53a4ab675bcb97a151584e25e1c0c1f7766627017c2f 64642 play/photos/abbey/malice-2.webp
985ffa3e35420bea76b4232d361d10cdf4af94869be444a5dc0935547f441d84 62130 play/photos/abbey/malice-3.webp
4bee6f36dcc1f73b95c824504e64443ef8a882dd99f817090ad5899051ce77ed 53716 play/photos/abbey/malice-4.webp
d502b2f621be376f1c88ac92d5c02c0ccdad803adffc9d1fca18b3a7f93757ed 58036 play/photos/abbey/mass.webp
8e3ba44c532d1a33fe8d1bfe710b79e1767baf0271af483cc2b0fbfac864fd23 29218 play/photos/abbey/quebecer-killed.webp
b26be0597e6c404162a1a01048d371f1da321857a81629065a5c357343428c82 36468 play/photos/abbey/quebecer-saved.webp
e7c234dd5d591b26b33318aa05eb3e1b76e88a3fc52aa61b211ae58927e309f0 20850 play/photos/abbey/quebecer.webp
1f4f32661fd0ffd09e57ffe0a78813346e9db554eb1b05f3a76254c1d1ea6246 46734 play/photos/abbey/sins.webp
ec0171196798ebe937cb1461df089f741426ae56aef4ec1242fdc746e98b00d8 53202 play/photos/abbey/sloth.webp
84d537f29ec62b49522dfae888e466a43299059398f58dc55aac0475f8360af7 48218 play/photos/abbey/wrath.webp
```
