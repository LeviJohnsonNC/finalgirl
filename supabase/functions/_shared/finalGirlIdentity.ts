/**
 * Cast identities reviewed against the pinned portrait photographs.
 * Shared by the app and edge prompts so stale clients cannot restore crossed data.
 * These describe the selected portraits, not official-card wardrobe or session injuries.
 */
export const REVIEWED_FINAL_GIRL_IDENTITIES: Readonly<Record<string, string>> = {
  Alice: 'A young adult woman with fair freckled skin, green eyes and long, thick, wavy copper-red hair worn loose. She wears a plain green short-sleeved V-neck T-shirt.',
  Selena: 'A young adult woman with medium-brown skin, brown eyes, an oval face and dark, tightly textured hair pulled up into a high round bun. She wears a plain yellow athletic tank top.',
  Mandy: 'A young adult woman with fair skin, blue eyes, an angular face and straight dark chin-length hair with a side part. She wears a black mesh athletic top over a black underlayer, black athletic hand wraps and black nail polish.',
  Cassie: 'A young adult woman with medium-brown skin, brown eyes, strong dark eyebrows and long, thick, wavy black hair worn loose. She wears a small silver nostril hoop, a silver septum ring, hoop earrings and a purple hoodie.',
  Adelaide: 'A young adult Black woman with deep brown skin, dark brown eyes, a softly oval face and tightly braided black hair pulled back. She wears a plain white sleeveless tank top.',
  Adrianne: 'A young adult with fair skin and straight burgundy-red shoulder-length hair with blunt bangs. She wears a dark high-neck knit top.',
  Asami: 'A woman in her twenties with warm olive-brown skin, dark eyes and nearly black hair gathered loosely behind her head, with long strands framing her forehead and cheeks. She wears a deep red draped garment over a natural-colored underlayer.',
  Ava: 'A young Black woman with deep brown skin, dark eyes and short natural black curls worn in a full rounded shape. She wears a soft pale-blue top with white trim at the neckline.',
  Barbara: 'A young adult woman with fair lightly freckled skin, pale green eyes, a rounded oval face and abundant copper-red tight curls around her shoulders. She wears a grey scoop-neck T-shirt.',
  Charlie: 'A fair-skinned woman with blue eyes, an angular face and short tousled blond hair. She wears a dark leather jacket over a red crew-neck shirt.',
  Ellen: 'A woman in her thirties with fair skin, dark eyes and thick shoulder-length dark curls. She wears a simple white crew-neck T-shirt.',
  Gabrielle: 'A young Black woman with deep brown skin, dark eyes and a chin-length cloud of tight purple curls worn under a plum knit cap. She wears grey denim overalls over a green top.',
  Ginny: 'A fair-skinned adult woman with a long face and shaggy, shoulder-length brown hair falling across her brow. She wears a red plaid flannel over a pale crew-neck top with red trim.',
  Gretel: 'A young adult woman with olive skin and long, loose, dark wavy hair with faded red and blue streaks toward the lower lengths. She wears a muted earth-toned top.',
  Gwynn: 'A young woman with fair freckled skin and auburn hair with a swept fringe and tied sections. Purple earrings, a green choker, a grey-lavender sleeveless shirt and a blue overall strap with a small pin distinguish her.',
  Heather: 'A fair-skinned young woman with dark-rooted yellow-blond hair cut in a tousled, chin-length bob. She wears a worn dark brown leather jacket over a black shirt.',
  Janelle: 'A fair-skinned young woman with an oval face and light brown waves, partly tied back under an oversized pink bow. She wears gold hoop earrings and a colorful patterned denim jacket.',
  Jenette: 'A Black woman with deep brown skin, strong cheekbones and black hair swept up in a high pompadour with cropped sides. She wears an olive tank top and a red cloth tied around her upper arm.',
  Dakota: 'A woman with long straight dark hair, gold earrings and a sleeveless olive field shirt. Her Ultimate face has a narrow marking across her eye.',
  Alois: 'A woman with a swept white mohawk, dark shaved undercut, camouflage tank and shoulder tattoo. Her Ultimate face has broad dark paint across her eyes.',
  Lindi: 'Adult nun with vivid green eyes, dark brows and dark hair tucked under a white veil. She wears a white habit and a gold cross necklace.',
  Rita: 'Older woman with short swept silver hair, violet drop earrings, a white lace collar and a rust-red blazer.',
  Joan: 'An adult woman with dark eyes and dark wavy hair pinned up with a swept fringe. She wears a dark red ribbed turtleneck and a small round gold pendant.',
  Joy: 'A fair-skinned young woman with light blond hair parted in the middle and braided into two long pigtails. She wears green plaid flannel with blue denim overalls.',
  Julie: 'A young woman with wavy, shoulder-length dark hair, voluminous layers and brow-length bangs. She wears a light-wash denim jacket with a grey T-shirt beneath it.',
  Kat: 'A fair-skinned adult woman with dark-blond hair swept back from her face. She wears gold-rimmed aviator sunglasses and a green jacket.',
  Kate: 'A fair-skinned woman with dark brown eyes and loose, straight black hair to the shoulders. She wears a heavy olive-brown parka with a thick fur-edged hood.',
  Christie: 'An adult woman with tousled collarbone-length dark brown waves, freckled fair skin and a charcoal denim jacket over a faded burgundy shirt.',
  Kenzie: 'A young woman with a medium complexion, dark eyes and long black hair swept to one side, with an undercut on the other. She wears dark clothing and a black choker with a silver ring.',
  Laurie: 'A fair-skinned woman with light blue eyes, an angular face and straight shoulder-length dark-blond hair worn loose with a side part. She wears a light-colored blouse.',
  Maureen: 'An adult woman with an olive complexion, dark eyes and long straight black hair with a side part. She wears a deep red blazer over a grey top.',
  Meghan: 'A young Black woman with dark eyes and tightly textured black hair in two large, round puffs. She wears a bright yellow V-neck T-shirt and a thin black choker.',
  Melanie: 'A fair-skinned woman with her blond hair gathered back and a loose side-swept fringe. She wears an olive-green shirt jacket over a pale tank and a thin dark choker.',
  Nancy: 'A fair-skinned woman with green eyes, a softly angular face and loose chin-length brown curls. She wears a plain teal short-sleeved top.',
  Octavia: 'A young woman with olive-toned skin, one brown eye and one blue eye, and a textured bleach-blond shag. She wears a light-wash denim jacket with embroidered patches.',
  Patsy: 'A fair-skinned young woman with freckles and short natural copper-red pixie hair. She wears a blue denim jacket with a raised collar.',
  Red: 'A young woman with warm brown skin, dark eyes and dark hair partly hidden by a red hood. She wears a red zip-up hoodie with pale drawstrings.',
  Reiko: 'A woman with light-to-medium skin, dark eyes, rounded cheeks and a blunt chin-length black bob with short straight bangs. She wears a blue top with narrow red stripes.',
  Rena: 'A young woman with warm medium-brown skin, long voluminous burgundy-purple curls, berry lipstick, a pink shirt, a purple outer layer and a turquoise pendant.',
  Ronda: 'A pale-skinned woman with light eyes, angular cheekbones, a bleach-blond tall mohawk with close sides and small silver ear piercings. She wears a mustard-yellow leather jacket over a pale shirt.',
  Sheila: 'A young adult Asian woman with medium-brown skin, dark brown eyes, and long dark waves worn loose past her shoulders. She wears large round wire-frame glasses, a pink sweater over a dark collared shirt and a blue denim jacket with cream shearling trim.',
  Tali: 'An adult woman with a medium complexion and long, loose, dark wavy hair under a faded olive field cap. She wears a white sleeveless top.',
  Uki: 'A woman with medium-toned skin, deep-set dark eyes, a rounded face and straight black hair. She wears a burnt-orange winter parka with a thick fur-edged hood.',
  Veronica: 'A woman with pale skin, an angular face and dark eyes. Her long dark hair is worn loose under a charcoal knit beanie, with a dark maroon outer jacket over a grey hoodie.',
  Vicky: 'An East Asian woman with dark eyes and long dark wavy hair. She wears a buckled dark neck strap and a faded blue denim jacket over a charcoal T-shirt.',
};

export function reviewedFinalGirlIdentity(name: string): string | undefined {
  return Object.prototype.hasOwnProperty.call(REVIEWED_FINAL_GIRL_IDENTITIES, name)
    ? REVIEWED_FINAL_GIRL_IDENTITIES[name]
    : undefined;
}

/** Keep supported caller descriptions for unlisted or future cast members. */
export function resolveFinalGirlIdentity(name: string, supplied?: string): string | undefined {
  return reviewedFinalGirlIdentity(name) ?? supplied;
}
