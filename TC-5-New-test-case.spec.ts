import { leapwork } from "./leapwork";

leapwork.variables.set("username", "de", leapwork.storage.LOCAL);
const lw__username = leapwork.variables.get("username", leapwork.storage.LOCAL) as string;

leapwork.configuration({
  timeoutMs: Math.max(
    Number(
      leapwork.team.settings.get("timeoutMs")
      ?? leapwork.workspace.settings.get("timeoutMs")
    ) || 0,
    30000
  ),
  enableSelfHeal:
    (leapwork.team.settings.get("enableSelfHeal")
      ?? leapwork.workspace.settings.get("enableSelfHeal")) !== "false",
  enableXpath:
    (leapwork.team.settings.get("enableXpath")
      ?? leapwork.workspace.settings.get("enableXpath")) !== "false",
  chromiumArgs:
    leapwork.team.settings.get("chromiumArgs")
      ?? leapwork.workspace.settings.get("chromiumArgs")
      ?? ["--deny-permission-prompts",
          "--disable-notifications"
        ],
  chromiumPrefs: leapwork.team.settings.get("chromiumPrefs")
      ?? leapwork.workspace.settings.get("chromiumPrefs")
      ?? { "credentials_enable_service": false,
          "profile":
          {
            "password_manager_enabled": false,
            "password_manager_leak_detection": false
          }
        },
});

// ai-studio-step-id: pw1kuf1xu0
await leapwork.step("Click the Log In button on the Salesforce login form", async () => {
    // Click button "Log In"
    await page.getByRole('button', { name: 'Log In' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"Login\"]" });

// ai-studio-step-id: pw14wrd0h0
await leapwork.step("Press Enter to submit the form", async () => {
    // Press Enter on element
    await page.keyboard.press("Enter");
}, { action: "keydown" });

// ai-studio-step-id: pw3b13p800
await leapwork.step("Click the Log In button on the Salesforce login form", async () => {
    // Click button "Log In"
    await page.getByRole('button', { name: 'Log In' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"Login\"]" });

// ai-studio-step-id: pw1j61znl0
await leapwork.step(`Fill the Username field with "${lw__username}" on the Salesforce login page`, async () => {
    const username = page.getByRole('textbox', { name: 'Username', exact: true });
    await expect(username).toHaveCount(1);
    await username.fill(String(lw__username));
}, { action: "input", relativeXpath: "//*[@id=\"username\"]" });

// ai-studio-step-id: pwi7w4ri00
await leapwork.step("Press Tab to move focus on the Salesforce login page", async () => {
    // Press Tab on element
    await page.keyboard.press("Tab");
}, { action: "keydown" });
