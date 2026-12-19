/**
 * Manual test of the Server Actions, outside Next.js.
 *
 *   pnpm test:actions
 *
 * Required in .env.local (see "test-requirements"):
 *   RESEND_API_KEY — the TEST key of the new site (domain clicksansbug.ch),
 *   never the production key.
 *
 * Real emails sent by the valid case, both to info@clicksansbug.ch: the
 * notification (subject "Demande de devis : Test automatique") and the
 * acknowledgement (subject "Votre demande est bien arrivée").
 */

// Runs without the "react-server" condition: under it, React Email cannot
// render (react-dom/server refuses to load). The "server-only" guard, which
// throws outside that condition, is therefore neutralised for this script only.
require.cache[require.resolve("server-only")] = {
  exports: {},
} as NodeJS.Module;

const REQUIRED = ["RESEND_API_KEY"] as const;
const TEST_VISITOR_EMAIL = "info@clicksansbug.ch";

type Case = {
  name: string;
  fields: Record<string, string>;
  expected: unknown;
};

async function main() {
  const missing = REQUIRED.filter((name) => !process.env[name]?.trim());
  if (missing.length > 0) {
    console.log("Non exécuté — accès manquants dans .env.local :");
    for (const name of missing) console.log(`  - ${name}`);
    process.exit(1);
  }

  // Imported after the check: src/config/env.ts throws without the variables.
  const { sendQuoteRequest } = await import("@/features/quote-request");

  const displayedLongAgo = String(Date.now() - 10_000);
  const valid = {
    nom: "Test automatique",
    ent: "Script test-actions",
    formule: "cinq pages",
    projet: "Demande envoyée par scripts/test-actions.ts.\nÀ ignorer.",
    email: TEST_VISITOR_EMAIL,
    tel: "+41 00 000 00 00",
    estimation:
      "Vous présenter, cinq pages : dès 1'500 francs\nTotal estimé : dès 1'500 francs",
    jeton: displayedLongAgo,
  };

  const cases: Case[] = [
    {
      name: "valide (envoie 2 vrais emails)",
      fields: valid,
      expected: { success: true, data: { track: true } },
    },
    {
      name: "invalide : nom et email vides",
      fields: { ...valid, nom: " ", email: "" },
      expected: {
        success: false,
        error: "VALIDATION",
        fieldErrors: {
          nom: ["Il manque votre nom pour pouvoir vous répondre."],
          email: ["Il manque votre email pour pouvoir vous répondre."],
        },
      },
    },
    {
      name: "invalide : lien dans le nom",
      fields: { ...valid, nom: "https://spam.example" },
      expected: {
        success: false,
        error: "VALIDATION",
        fieldErrors: { nom: ["Retirez le lien de votre nom, merci."] },
      },
    },
    {
      name: "refus : envoi en moins de 3 secondes",
      fields: { ...valid, jeton: String(Date.now()) },
      expected: { success: false, error: "TOO_FAST" },
    },
    {
      name: "refus : piège rempli (faux succès, aucun email)",
      fields: { ...valid, adresse: "Rue du Test 1" },
      expected: { success: true, data: { track: false } },
    },
    {
      name: "refus : formule trafiquée",
      fields: { ...valid, formule: "dix pages" },
      expected: { success: false, error: "SEND_FAILED" },
    },
  ];

  let failures = 0;
  for (const testCase of cases) {
    const formData = new FormData();
    for (const [key, value] of Object.entries(testCase.fields)) {
      formData.set(key, value);
    }
    const result = await sendQuoteRequest(null, formData);
    const ok = JSON.stringify(result) === JSON.stringify(testCase.expected);
    if (!ok) failures += 1;
    console.log(
      `${ok ? "OK    " : "ÉCHEC "} sendQuoteRequest — ${testCase.name}`,
    );
    if (!ok) {
      console.log(`       attendu : ${JSON.stringify(testCase.expected)}`);
      console.log(`       obtenu  : ${JSON.stringify(result)}`);
    }
  }

  console.log(`\n${cases.length - failures}/${cases.length} OK`);
  process.exit(failures > 0 ? 1 : 0);
}

main().catch((error: unknown) => {
  console.log("ÉCHEC : erreur inattendue du script");
  console.log(error instanceof Error ? error.name : typeof error);
  process.exit(1);
});
