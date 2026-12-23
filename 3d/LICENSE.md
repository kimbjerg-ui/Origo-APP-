# Licens for 3D-modellerne i denne mappe

Filerne `arm.json`, `ben.json`, `skelet.json`, `ryg.glb`, `krop3.glb`, `fod2.glb`, `knae.glb`, `skulder.glb`, `albue.glb` og `haand.glb` er **bearbejdede udgaver** af åbne 3D-modeller. De deles her under **CC BY-SA 4.0** (https://creativecommons.org/licenses/by-sa/4.0/).

Billederne `img/roe-*.webp` er beregnet ud fra `krop.glb` med `gen/roentgen.py` (hjerte, lever, luftrør, hud og metal er lagt til som enkle former). De er bearbejdninger og deles også under **CC BY-SA 4.0** med samme kreditering.

Kun disse 3D-filer og de beregnede røntgenbilleder er omfattet af denne licens. Resten af Origo (kode, tekster, øvrige billeder) er ikke omfattet.

## Kilder og kreditering

| Kilde | Ophav | Licens | Brugt i |
|---|---|---|---|
| Open3DModel (AnatomyTOOL), https://anatomytool.org/open3dmodel | LUMC Leiden, UMC Utrecht, Maastricht University, KU Leuven m.fl. | CC BY-SA 4.0 | alle filer |
| Z-Anatomy, https://github.com/Z-Anatomy/Models-of-human-anatomy | Gauthier Kervyn, Marcin Zielinski | CC BY-SA 4.0 | `ryg.glb` og `krop3.glb` (sternocleidomastoideus, longus colli/capitis og de suboccipitale muskler) |
| BodyParts3D, https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html | The Database Center for Life Science | CC BY 4.0 | grundlag for Open3DModel og Z-Anatomy |
| BodyParts3D (STL-udgaven, https://github.com/Kevin-Mattheus-Moerman/BodyParts3D) | © 2008 The Database Center for Life Science (Life Science Integrated Database Center) | CC BY-SA 2.1 Japan | knoglerne i `krop3.glb` og `fod2.glb` |

Open3DModel er selv bygget på BodyParts3D og Z-Anatomy.

## Ændringer foretaget af Origo

- Teksturer fjernet.
- Geometrien forenklet og komprimeret til visning på nettet (glTF/GLB).
- Dele samlet og navngivet til Origos visning.
- `krop3.glb` er de fire andre filer samlet til én hel krop, bygget med `gen/krop.mjs`: kurver er rundet, og ansigtets højre side er spejlet til venstre.
- Knoglerne i `krop3.glb` og `fod2.glb` er fra BodyParts3D i høj opløsning, lagt oven på de tidligere knogler (`gen/knogler.py`), forenklet og med beregnede skygger.
- `fod2.glb` er højre fod og ankel fra `ben.json`, bygget med `node gen/krop.mjs fod`: skåret af over anklen, kurver rundet, og hver del har fået vægte, så den kan følge fodens bevægelser.
- `knae.glb`, `skulder.glb`, `albue.glb` og `haand.glb` er bygget på samme måde af højre side af `ben.json` og `arm.json`.

Der er ikke lagt noget til, der gør modellerne til andet end en forenklet gengivelse af originalerne. Kilderne anbefaler eller godkender ikke Origo.

## English summary

These files are modified versions of open 3D models (Open3DModel / AnatomyTOOL, Z-Anatomy, BodyParts3D) and are shared under CC BY-SA 4.0. Changes: textures removed, geometry simplified and compressed for the web, parts combined and renamed. No endorsement by the original authors is implied.
