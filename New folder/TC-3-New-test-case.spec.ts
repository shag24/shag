// import configuration
import { leapwork } from "./leapwork";

import { NewTestLogin } from "@assets/New folder/New test login";

// Keep username variable comment
leapwork.variables.set("username", "Admin", leapwork.storage.LOCAL);
const lw__username = leapwork.variables.get("username", leapwork.storage.LOCAL) as string;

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


// Username
// ai-studio-step-id: pwv5uq3y00
await leapwork.step("Use test case: New test login", async () => {
    return await NewTestLogin();
}, { action: "asset_reference", linkedAssetType: "test-case" });

// ai-studio-step-id: pw16povrd0
await leapwork.step(`Fill the Username field with "${lw__username}"`, async () => {
    // Fill textbox "Username"
    await page.getByRole('textbox', { name: 'Username' }).fill(String(lw__username));
}, { action: "input", relativeXpath: ".//div[2]/form/div[1]/div/div[2]/input[@name=\"username\"]" });

// write Username
// ai-studio-step-id: pwdfp18o00
await leapwork.step("Click the Username field on the OrangeHRM login page", async () => {
    // Click textbox "Username"
    await page.getByRole('textbox', { name: 'Username' }).click();
}, { action: "click", relativeXpath: ".//div[2]/form/div[1]/div/div[2]/input[@name=\"username\"]" });

// Password
// write password
// ai-studio-step-id: pwom508500
await leapwork.step("Fill the Password field on the OrangeHRM login page", async () => {
    // Fill textbox "Password"
    await page.getByRole('textbox', { name: 'Password' }).fill(leapwork.variables.getSecret("pwd_LI84o8bO"));
}, { action: "input", relativeXpath: ".//div[2]/form/div[2]/div/div[2]/input[@name=\"password\"]" });

// login button
// ai-studio-step-id: pwmex3ew00
await leapwork.step("Click the Login button on the OrangeHRM login form", async () => {
    // Click button "Login"
    await page.getByRole('button', { name: 'Login' }).click();
}, { action: "click", relativeXpath: ".//div/div[2]/div[2]/form/div[3]/button" });

// login button
// ai-studio-step-id: pw1xlm62o0
await leapwork.step("Click the Admin link in the main navigation menu", async () => {
    // Click span
    await page.getByRole('link', { name: 'Admin' }).click();
}, { action: "click", relativeXpath: ".//nav[@aria-label=\"Sidepanel\"]/div[2]/ul/li[1]/a/span" });
