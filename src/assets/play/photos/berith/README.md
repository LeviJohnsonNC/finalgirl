# Berith artwork

The [source ledger](../../../../../docs/imports/berith.md) maps the owner's photographs to game facts. B6 is preserved at `src/assets/box-art/a-demon-in-the-shadows.png`. Only the 382×576 WebP cover thumbnail trims the empty surround. Both art modes share that cover.

The new photographs are original generated, staged horror stills with practical costumes and a consumer film look. The two-column sheets read left to right, then down. Each 1254×1254 sheet yielded six independent 617×408 crops with a 5px inset. Full Play and Rules scenes use WebP quality 87. Power, Finale and Minor choices use centered 288×162 WebP derivatives. The app supplies text, counters, hearts and hidden markers separately. See `berithArt.ts` for focal points.

| Generated master | SHA-256 | Outputs in reading order |
| --- | --- | --- |
| `exec-2dbc671a-1baf-4b3a-855c-fb0fdb484a63.png` | `b0bf1554798c0b87c847285f5f973938dee2ace5dedcb741c2d1e2973b3074b1` | banner, possessed, heavenly, hellish, restored, lost |
| `exec-d4c19c81-626f-447a-b7e5-8f7b39829b73.png` | `d1074bc98d1e5830cbf3cc56758a30e10129ceae10445ae9385f9aa3a675310c` | lamb, alive, rejecting, satanic, spiritual, earth |
| `exec-d28dd9f5-18ed-46d8-bb44-3b0c3f452fca.png` | `14b3663cf04a2f663eadf226ecf88fcc7235cbe2764b7f142a5279c5de79c938` | wants, legions, curse, blasphemy, leave, hell |
| `exec-1769ba03-61d6-4234-ba66-1ce84687c34e.png` | `46279a538cb758eddf737714c0ee4e94230596c740ccd61095f2988075db268a` | belong, exorcism, die, mother, liar, serpents |
| `exec-8a31e9af-b824-4a48-8e93-4ecb89cee0e9.png` | `ab9e06aa67c30236b85c8e8b130333392060a68828b4ca7bd8f0cdcd3c95c24c` | god, name, expel, lindi-ultimate, rita-ultimate, expelled |
| `exec-55d9648d-3483-412e-a963-2d9ff35b7bd2.png` | `01edf8bea36a9dc7ac67cdc35e8a7d775c27484f213de66b63938116cade76ef` | Berith identity, 1024×1536 |
| `exec-ff6000cb-b99c-43dd-ad76-b8828d225eb9.png` | `70bcb6991b480a111c38f425c8bf2d4bbb331faa3b091b6c5c0a2770d63f0103` | Lindi identity, healthy, critical |
| `exec-808be15d-a563-4596-872a-91dd9637664a.png` | `8fc365326a07a7147ce71af373a584528fb6be529a39d0b3529e0d695394d575` | Rita identity, healthy, critical |
| `exec-c1e9e011-7ed4-4952-8afd-be56872f301f.png` | `d28fd44412b1aa8018809ce9fcfbdb700957d0d2722017bdd06c8a500cf9faaa` | Collection print scene, 960×480 |

The two 1774×887 portrait triptychs were split at x offsets 5, 597 and 1188, y 8. Identity PNGs are 580×870. Health variants are 512×768. The photographic identities are also the fallback in the standard art setting. The girls' alternate Ultimate faces use the individual chapel takes above. The print scene is a separate woodcut composition. Original raw photographs and generated sheets stay outside the shipped bundle.

For release, use the JPEGs in `supabase/reference-assets/` and the immutable keys in `openingReferenceManifest.ts`. The private bucket is `opening-references`. Run `npm run check:assets` to verify JPEG hashes, image sizes and duplicate checks. Upload and verify all three keys before switching renderer versions.
