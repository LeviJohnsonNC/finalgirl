import { test, expect, activeGame } from "./fixtures";
import { openFromPlay } from "./play-helpers";

test("collection Back returns through its real origin, including the theater", async ({
  page,
  archive,
}) => {
  await archive.install(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Collection", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "MY COLLECTION" }),
  ).toBeVisible();
  await page
    .locator("footer")
    .getByRole("button", { name: "Back", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "START THE TAPE" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Stats", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "STATS", exact: true }),
  ).toBeVisible();
  await page
    .locator("footer")
    .getByRole("button", { name: "COLLECTION", exact: true })
    .click();
  // Selecting the current destination again must not create a self-return loop.
  await page
    .locator("footer")
    .getByRole("button", { name: "COLLECTION", exact: true })
    .click();
  await page
    .locator("footer")
    .getByRole("button", { name: "Back", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "STATS", exact: true }),
  ).toBeVisible();
  await page
    .locator("footer")
    .getByRole("button", { name: "Back", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "START THE TAPE" }),
  ).toBeVisible();
  expect(archive.calls).toEqual([]);
});

test("returning from collection preserves a live game and its recorded count", async ({
  page,
  archive,
}) => {
  await archive.install(page, {
    draft: {
      ...activeGame,
      playMode: true,
      playEvents: [
        {
          id: "33333333-3333-4333-8333-333333333333",
          at: 1,
          kind: "start",
          round: 3,
          saved: 2,
          killed: 1,
        },
      ],
    },
  });
  await page.goto("/");
  await page.getByRole("button", { name: "RESUME GAME", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Save one victim" }),
  ).toBeVisible();
  await openFromPlay(page, "COLLECTION");
  await page
    .locator("footer")
    .getByRole("button", { name: "Back", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Save one victim" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Next round" }).locator("strong"),
  ).toHaveText("3");
  expect(archive.calls).toEqual([]);
});

test("module cards show the supplied Buddyland cover, blurb and complete cast on small screens", async ({
  page,
  archive,
}, testInfo) => {
  archive.films.push("s4-buddyland");
  await archive.install(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Collection", exact: true }).click();
  const card = page.locator(".collection-film").filter({
    has: page.getByRole("heading", {
      name: "Bad Times at Buddyland",
      exact: true,
    }),
  });
  await card.scrollIntoViewIfNeeded();
  await expect(card.getByText(/The party is over/)).toBeVisible();
  for (const name of ["Billy the Bear", "Buddyland"])
    await expect(
      card.locator(".collection-cast").getByText(name, { exact: true }),
    ).toBeVisible();
  for (const name of ["Rena", "Gwynn"])
    await expect(
      card.getByRole("button", { name: `View ${name} info`, exact: true }),
    ).toBeVisible();
  const cover = card.getByRole("img", {
    name: "Bad Times at Buddyland box art",
    exact: true,
  });
  await expect
    .poll(() => cover.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeLessThanOrEqual(384);
  await expect(cover).toHaveAttribute("src", /\.webp$/);
  await expect
    .poll(() =>
      cover.evaluate(
        (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
      ),
    )
    .toBe(true);
  await expect(card.getByRole("switch")).toBeChecked();
  await page.screenshot({
    path: testInfo.outputPath("collection-buddyland.png"),
    fullPage: false,
  });
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }
  expect(archive.calls).toEqual([]);
});

test("illustrated shelf covers the catalog and opens truthful character details", async ({
  page,
  archive,
}, info) => {
  await archive.install(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Collection", exact: true }).click();
  await expect(page.locator(".collection-film")).toHaveCount(24);
  await expect(page.locator(".collection-girl-link")).toHaveCount(44);
  const greenTerror = page.locator('[data-film-id="s4-green-terror"]');
  await expect(
    greenTerror.getByRole("button", { name: "View Dakota info", exact: true }),
  ).toBeVisible();
  await expect(
    greenTerror.getByRole("button", { name: "View Alois info", exact: true }),
  ).toBeVisible();
  const upcoming = page.locator("[data-coming-soon=true]");
  await expect(upcoming).toHaveCount(0);
  const demon = page.locator('[data-film-id="s4-demon-shadows"]');
  await expect(demon.getByRole("switch")).toBeEnabled();
  await expect(demon.locator(".collection-girl-link")).toHaveCount(2);
  await expect(demon).toContainText("Location pending");
  const vignette = page.locator('[data-film-id="s1-terror-from-above"]');
  await expect(vignette.locator(".collection-girl-link")).toHaveCount(1);
  await expect(vignette).toContainText("Your choice");
  await expect(page.getByRole("button", { name: "View Julie info", exact: true })).toHaveCount(0);
  const excerpts = {
    Kenzie: "locked study",
    Christie: "trust fund",
    Meghan: "ready for a life beyond",
    Ronda: "Hammond University",
    Adrianne: "community theatre",
    Maureen: "charity auction",
    Patsy: "expecting her first child",
    Gabrielle: "daydreams",
    Melanie: "",
  };
  for (const [name, excerpt] of Object.entries(excerpts)) {
    const trigger = page.getByRole("button", {
      name: `View ${name} info`,
      exact: true,
    });
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await expect(
      dialog.getByRole("heading", { name, exact: true }),
    ).toBeVisible();
    const bio = dialog.getByRole("region", { name: `${name} backstory` });
    await expect(bio).toBeVisible();
    if (excerpt) await expect(bio).toContainText(excerpt);
    const appOriginal = name === "Adrianne" || name === "Maureen";
    await expect(bio.getByText("App original", { exact: true })).toHaveCount(appOriginal ? 1 : 0);
    if (appOriginal) {
      await expect(dialog.locator(".girl-ability")).toHaveCount(1);
      await dialog.screenshot({ path: info.outputPath(`${name.toLowerCase()}-dossier.png`) });
    }
    if (name === "Gabrielle" || name === "Melanie") {
      await expect(dialog.getByText("5 starting health", { exact: true })).toBeVisible();
      await dialog.locator(".girl-ability > summary").click();
      await expect(dialog.getByText(name === "Gabrielle" ? /top card of any deck/ : /Once per Action phase, you may lose 1 Health/)).toBeVisible();
      await expect(dialog.locator(".girl-rescue-rewards li")).toHaveCount(name === "Gabrielle" ? 4 : 6);
      await expect(dialog.locator(".girl-personal-item")).toHaveCount(0);
    } else if (name === "Kenzie" || name === "Christie") {
      await expect(dialog.getByText("5 starting health", { exact: true })).toBeVisible();
      await dialog.locator(".girl-ability > summary").click();
      await expect(dialog.getByText(name === "Kenzie" ? /cost of a single copy/ : /shuffle the other into the deck/)).toBeVisible();
      await expect(dialog.locator(".girl-rescue-rewards li")).toHaveCount(name === "Kenzie" ? 5 : 4);
    } else if (!appOriginal) {
      await expect(dialog.locator(".girl-reference")).toHaveCount(0);
    }
    await dialog.getByRole("button", { name: "Close", exact: true }).click();
    await expect(trigger).toBeFocused();
  }
  expect(archive.itemReads).toEqual([]);
  expect(archive.calls).toEqual([]);
});

test("The Green Terror dossiers show both paragraphs of each supplied backstory", async ({
  page,
  archive,
}) => {
  await archive.install(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Collection", exact: true }).click();
  const film = page.locator('[data-film-id="s4-green-terror"]');
  const backstories = [
    {
      name: "Dakota",
      opening: "Jaguares de la Libertad",
      ending: "a boring life back in Oklahoma.",
    },
    {
      name: "Alois",
      opening: "Major Alois Ryder",
      ending: "some backwater dive bar.",
    },
  ];

  for (const { name, opening, ending } of backstories) {
    await film
      .getByRole("button", { name: `View ${name} info`, exact: true })
      .click();
    const dialog = page.getByRole("dialog");
    const bio = dialog.getByRole("region", {
      name: `${name} backstory`,
      exact: true,
    });
    const paragraphs = bio.locator("p");
    await expect(paragraphs).toHaveCount(2);
    await expect(paragraphs.first()).toContainText(opening);
    await expect(paragraphs.last()).toContainText(ending);
    await expect(bio.getByText("App original", { exact: true })).toHaveCount(0);
    await bio.press("End");
    await expect(bio).not.toHaveAttribute("data-more-below", "true");
    await expect(paragraphs.last()).toBeInViewport();
    await dialog.getByRole("button", { name: "Close", exact: true }).click();
  }
});

test("cover and portrait failures leave cards usable and reload restores artwork", async ({
  page,
  archive,
}) => {
  await archive.install(page);
  let fail = true;
  await page.route(/\/assets\/(happy-trails-.*|laurie-.*)\.webp$/, (route) =>
    fail ? route.abort() : route.continue(),
  );
  await page.goto("/");
  await page.getByRole("button", { name: "Collection", exact: true }).click();
  const card = page.locator('[data-film-id="s1-camp-happy-trails"]');
  await card.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await expect(
    card.getByText("Cover unavailable", { exact: true }),
  ).toBeVisible();
  await expect(card.locator(".collection-scene")).toHaveCount(0);
  await expect(
    card.getByRole("heading", { name: "The Happy Trails Horror", exact: true }),
  ).toBeVisible();
  const trigger = card.getByRole("button", {
    name: "View Laurie info",
    exact: true,
  });
  await expect(card.locator(".collection-portrait-fallback")).toHaveText("L");
  await trigger.click();
  await expect(
    page
      .getByRole("dialog")
      .getByRole("heading", { name: "Laurie", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Close", exact: true })
    .click();
  const before = await card.getByRole("switch").isChecked();
  await card.locator(".collection-ownership > span").click();
  await expect(card.getByRole("switch")).toBeChecked({ checked: !before });
  await expect
    .poll(() => archive.films.includes("s1-camp-happy-trails"))
    .toBe(!before);
  fail = false;
  await page.reload();
  await page.getByRole("button", { name: "Collection", exact: true }).click();
  await card.evaluate((el) => el.scrollIntoView({ block: "center" }));
  const cover = card.getByRole("img", {
    name: "The Happy Trails Horror box art",
    exact: true,
  });
  await expect
    .poll(() => cover.evaluate((el: HTMLImageElement) => el.naturalWidth))
    .toBeGreaterThan(0);
  await expect(card.locator(".collection-scene")).toHaveCount(1);
  await expect(card.locator(".collection-portrait-fallback")).toHaveCount(0);
});

test("The Green Terror can be added to and removed from the collection", async ({
  page,
  archive,
}) => {
  const filmId = "s4-green-terror";
  await archive.install(page);
  await page.goto("/");
  const openCollection = () =>
    page.getByRole("button", { name: "Collection", exact: true }).click();
  await openCollection();
  const card = page.locator(`[data-film-id="${filmId}"]`);
  const toggle = card.getByRole("switch", { name: "Own The Green Terror" });

  await expect(toggle).toBeEnabled();
  await expect(toggle).not.toBeChecked();
  await card.getByText("Unowned", { exact: true }).click();
  await expect(toggle).toBeChecked();
  await expect.poll(() => archive.films).toContain(filmId);

  await page.reload();
  await openCollection();
  await expect(toggle).toBeChecked();
  await toggle.click();
  await expect(toggle).not.toBeChecked();
  await expect.poll(() => archive.films).not.toContain(filmId);

  await page.reload();
  await openCollection();
  await expect(toggle).toBeEnabled();
  await expect(toggle).not.toBeChecked();
});

test("ownership survives a rejected write and collection load errors keep editing disabled", async ({
  page,
  archive,
}) => {
  await archive.install(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Collection", exact: true }).click();
  const card = page.locator('[data-film-id="s1-creech-manor"]');
  const toggle = card.getByRole("switch");
  await expect(toggle).toBeEnabled();
  archive.failWrites = true;
  await toggle.click();
  await expect(toggle).toBeChecked();
  await expect
    .poll(() =>
      page.evaluate(() =>
        Object.keys(localStorage).some(
          (key) =>
            key.startsWith("final-girl-collection-outbox-v1:") &&
            localStorage.getItem(key)!.includes("s1-creech-manor"),
        ),
      ),
    )
    .toBe(true);
  expect(archive.films).not.toContain("s1-creech-manor");
  archive.failWrites = false;
  await page.evaluate(() => window.dispatchEvent(new Event("online")));
  await expect.poll(() => archive.films).toContain("s1-creech-manor");
  let failLoad = true;
  await page.route("**/rest/v1/user_settings**", (route) =>
    failLoad
      ? route.fulfill({
          status: 503,
          contentType: "application/json",
          headers: { "access-control-allow-origin": "*" },
          body: JSON.stringify({ message: "Unavailable" }),
        })
      : route.fallback(),
  );
  await page.reload();
  await page.getByRole("button", { name: "Collection", exact: true }).click();
  await expect(
    page.getByText("CLOUD ARCHIVE RECONNECTING", { exact: true }),
  ).toBeVisible();
  await expect(toggle).toBeDisabled();
  await expect(toggle).toBeChecked();
  await expect(
    card.getByRole("heading", {
      name: "The Haunting of Creech Manor",
      exact: true,
    }),
  ).toBeVisible();
  failLoad = false;
  await page
    .getByRole("button", { name: "RETRY COLLECTION LOAD", exact: true })
    .click();
  await expect(toggle).toBeEnabled();
  await expect(toggle).toBeChecked();
});

test("both image preferences retain small cover and portrait derivatives", async ({
  page,
  archive,
}) => {
  archive.films.push("s4-buddyland");
  await archive.install(page);
  let ai = false;
  await page.route("**/rest/v1/user_image_settings**", (route) =>
    route.fulfill({
      contentType: "application/json",
      headers: { "access-control-allow-origin": "*" },
      body: JSON.stringify(
        route.request().headers().accept?.includes("vnd.pgrst.object")
          ? { auto_generate_images: false, use_ai_casting_art: ai }
          : [{ auto_generate_images: false, use_ai_casting_art: ai }],
      ),
    }),
  );
  await page.goto("/");
  await page.getByRole("button", { name: "Collection", exact: true }).click();
  const card = page.locator('[data-film-id="s4-buddyland"]');
  await card.evaluate((el) => el.scrollIntoView({ block: "center" }));
  const cover = card.getByRole("img", {
    name: "Bad Times at Buddyland box art",
    exact: true,
  });
  await expect
    .poll(() => cover.evaluate((el: HTMLImageElement) => el.naturalWidth))
    .toBeGreaterThan(0);
  const official = await cover.getAttribute("src");
  ai = true;
  await page.reload();
  await page.getByRole("button", { name: "Collection", exact: true }).click();
  await card.evaluate((el) => el.scrollIntoView({ block: "center" }));
  // The supplied official and AI Buddyland files are byte-identical. Vite
  // correctly deduplicates their derivatives to one URL in a production build.
  await expect(cover).toHaveAttribute("src", official!);
  await expect(cover).toHaveAttribute("src", /\.webp$/);
  for (const image of await card
    .locator(".collection-girl-portrait img")
    .all()) {
    await expect(image).toHaveAttribute("src", /\.webp$/);
    await expect
      .poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth))
      .toBeGreaterThan(0);
    expect(
      await image.evaluate((el: HTMLImageElement) => el.naturalWidth),
    ).toBeLessThanOrEqual(256);
  }
  await expect(card.getByRole("switch")).toBeChecked();
  expect(archive.itemReads).toEqual([]);
});

test("all films load distinct display faces and share one medium sans-serif supporting font", async ({
  page,
  archive,
}) => {
  await archive.install(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Collection", exact: true }).click();
  // Navigation can finish before the mocked collection response is rendered.
  await expect(page.locator(".collection-film")).toHaveCount(24);
  await page.evaluate(() => document.fonts.ready);
  const fonts = await page
    .locator(".collection-film")
    .evaluateAll(async (cards) => {
      const result = [];
      for (const card of cards) {
        const title = card.querySelector("h3")!,
          copy = card.querySelector(".collection-pitch p")!;
        const t = getComputedStyle(title),
          b = getComputedStyle(copy);
        const loaded = await document.fonts.load(
          `${t.fontWeight} 30px ${t.fontFamily}`,
          title.getAttribute("aria-label")!,
        );
        result.push({
          title: t.fontFamily,
          body: b.fontFamily,
          weight: b.fontWeight,
          loaded:
            loaded.length > 0 &&
            loaded.every((face) => face.status === "loaded"),
        });
      }
      return result;
    });
  expect(new Set(fonts.map((f) => f.title)).size).toBe(24);
  for (const font of fonts) {
    expect(font.body).toContain("Source Sans 3");
    expect(font.weight).toBe("500");
    expect(font.loaded).toBe(true);
  }
  for (const width of [320, 390, 1366]) {
    await page.setViewportSize({ width, height: 844 });
    for (const line of await page
      .locator(".collection-film-title > span > span")
      .all()) {
      expect(
        await line.evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
      ).toBe(true);
    }
  }
});
