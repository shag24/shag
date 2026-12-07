import { leapwork } from "./leapwork";

leapwork.configuration({
  timeoutMs: Number(
    leapwork.team.settings.get("timeoutMs")
    ?? leapwork.workspace.settings.get("timeoutMs")
  ) || 5000,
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

// ai-studio-step-id: pw11hhnmo0
await leapwork.step("Open https://leapwork.com/", async () => {
    await page.goto("https://leapwork.com/", { waitUntil: 'load' });
}, { action: "navigate" });

// ai-studio-step-id: pw2bpds900
await leapwork.step("Click the “Accept all” button to accept cookies on the Leapwork homepage", async () => {
    // Click button "Accept all"
    await page.getByRole('button', { name: 'Accept all' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"onetrust-accept-btn-handler\"]" });

 // Click link "Platform"
// ai-studio-step-id: pwzi0kis00
await leapwork.step("Click the Platform link in the navigation menu", async () => {
    // Click link "Platform"
    await page.getByRole('link', { name: 'Platform', exact: true }).click();
}, { action: "click", relativeXpath: ".//nav/div/ul/li[1]/div/a" });

//solution
// ai-studio-step-id: pw1p25qsn0
await leapwork.step("Click SOLUTIONS in the main navigation menu", async () => {
    // Click link "SOLUTIONS"
    await page.getByRole('link', { name: 'SOLUTIONS', exact: true }).click();
}, { action: "click", relativeXpath: ".//nav/div/ul/li[2]/div/a" });
