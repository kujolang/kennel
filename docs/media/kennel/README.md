# Kennel · Install once. Use it in every repo.

[Watch the film](Kennel.mp4) · [Transcript](transcript.txt) · [English captions](captions.srt) · [Set up Kennel](../../../docs/global-tools.md)

With Kujo and Kennel installed and Kennel’s bin directory on PATH, install ChangeBucket once for your user.

```sh
kennel tool install changebucket
```

Run `changebucket` from each Git checkout. It reads the change footprint of the current repository. Kennel keeps the global tool’s dependencies and lockfile in its own home.

## What we measured

We prepared three disposable repositories. Each contained five tracked source files, a manifest and a lockfile. We installed ChangeBucket 1.1.1 once from the official registry with a review build of Kennel 1.2.2. We edited one source file in shop, three in api and five in docs. The same installed command reported those counts in the three repositories. All three kennel.toml files and all three kennel.lock files matched their pre-install copies byte for byte.

This is a demonstration of global tool installation. Project dependency commands such as `kennel add` serve a different purpose and can edit the project files.

Run `bash measure.sh` here with Git, Kujo, Bash and registry access. It installs the current checkout under a temporary home, runs the demo, compares the six files and removes the fixtures. See [recorded results](proof.txt). An unversioned install follows the current stable release, so newer tool versions may differ from the recording.

## Production

The package follows three stops on a route. The line animation is a monochrome grade of the existing Bloodshot Trace render. The parcel, station labels and comparison table are drawn in film.mjs. The [dither art](https://kujolang.ai/assets/images/ecosystem/kennel-package-system.webp), K and Departure Mono are from Kujo’s website.

Use Node 26 and FFmpeg. Run `npm ci`, then `bash render.sh preview` for stills. The original Sound instrumental ducks under eight ElevenLabs v4 Siren cues. Copy script.json to voice.json and reuse local takes. Regenerating missing takes via `node narrate.mjs --allow-tts` requires approval and ElevenLabs credits. With takes available, `bash render.sh` produces the film and `node check.mjs` replays the registry demo and verifies the exported streams and captions.
