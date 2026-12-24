import { leapwork } from "./leapwork";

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

// ai-studio-step-id: pw161j11c0
await leapwork.step("Double-click the Username field on the Salesforce login page", async () => {
    // Double-click textbox "Username"
    await page.getByRole('textbox', { name: 'Username' }).dblclick();
}, { action: "dblclick", relativeXpath: "//*[@id=\"username\"]" });

// ai-studio-step-id: pwpxl4p900
await leapwork.step("Press Tab on the Salesforce login page", async () => {
    // Press Tab on element
    await page.keyboard.press("Tab");
}, { action: "keydown" });

// ai-studio-step-id: pwhc33eq00
await leapwork.step("Press Tab to move to the next field on the Salesforce login page", async () => {
    // Press Tab on element
    await page.keyboard.press("Tab");
}, { action: "keydown" });
