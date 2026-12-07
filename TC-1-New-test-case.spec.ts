import { leapwork } from "./leapwork";

leapwork.variables.set("username", "Admin", leapwork.storage.LOCAL);
const lw__username = leapwork.variables.get("username", leapwork.storage.LOCAL) as string;

leapwork.variables.set("typeForHints", "abh", leapwork.storage.LOCAL);
const lw__typeForHints = leapwork.variables.get("typeForHints", leapwork.storage.LOCAL) as string;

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

// ai-studio-step-id: pwdfp18o00
await leapwork.step("Click the Username field on the OrangeHRM login page", async () => {
    // Click textbox "Username"
    await page.getByRole('textbox', { name: 'Username' }).click();
}, { action: "click", relativeXpath: ".//div[2]/form/div[1]/div/div[2]/input[@name=\"username\"]" });

// ai-studio-step-id: pw1gavnhz0
await leapwork.step(`Fill the Username field with "${lw__username}" on the OrangeHRM login page`, async () => {
    // Fill textbox "Username"
    await page.getByRole('textbox', { name: 'Username' }).fill(String(lw__username));
}, { action: "input", relativeXpath: ".//div[2]/form/div[1]/div/div[2]/input[@name=\"username\"]" });

// ai-studio-step-id: pwylzwa200
await leapwork.step("Click the Password field on the OrangeHRM login form", async () => {
    // Click textbox "Password"
    await page.getByRole('textbox', { name: 'Password' }).click();
}, { action: "click", relativeXpath: ".//div[2]/form/div[2]/div/div[2]/input[@name=\"password\"]" });

// ai-studio-step-id: pwcvpm3900
await leapwork.step("Fill the Password field with the user's password", async () => {
    // Fill textbox "Password"
    await page.getByRole('textbox', { name: 'Password' }).fill(leapwork.variables.getSecret("pwd_esOTHJ33"));
}, { action: "input", relativeXpath: ".//div[2]/form/div[2]/div/div[2]/input[@name=\"password\"]" });

// ai-studio-step-id: pwmex3ew00
await leapwork.step("Click the Login button on the OrangeHRM login form", async () => {
    // Click button "Login"
    await page.getByRole('button', { name: 'Login' }).click();
}, { action: "click", relativeXpath: ".//div/div[2]/div[2]/form/div[3]/button" });

// ai-studio-step-id: pw110ecx50
await leapwork.step("Click the Admin menu item", async () => {
    // Click span
    await page.getByRole('link', { name: 'Admin' }).click();
}, { action: "click", relativeXpath: ".//nav[@aria-label=\"Sidepanel\"]/div[2]/ul/li[1]/a/span" });

// ai-studio-step-id: pwoj6j3i00
await leapwork.step("Click the User Role dropdown labeled \"-- Select --\"", async () => {
    // Click i
    await page.locator('.oxd-icon.bi-caret-up-fill.oxd-select-text--arrow').click();
}, { action: "click", relativeXpath: ".//div/div[2]/div/div[1]/div[2]/i" });

// ai-studio-step-id: pwqfgw0900
await leapwork.step("Click the Reset button in the user search form", async () => {
    // Click button "Reset"
    await page.getByRole('button', { name: 'Reset' }).click();
}, { action: "click", relativeXpath: ".//div/div[1]/div[2]/form/div[2]/button[1]" });

// ai-studio-step-id: pw1uf8dqc0
await leapwork.step("Click the Status dropdown to view available options", async () => {
    // Click i
    await page.locator('.oxd-icon.bi-caret-up-fill.oxd-select-text--arrow').click();
}, { action: "click", relativeXpath: ".//div/div[2]/div/div[1]/div[2]/i" });

// ai-studio-step-id: pw1ha0hdn0
await leapwork.step("Click the Reset button in the user search form", async () => {
    // Click button "Reset"
    await page.getByRole('button', { name: 'Reset' }).click();
}, { action: "click", relativeXpath: ".//div/div[1]/div[2]/form/div[2]/button[1]" });

// ai-studio-step-id: pw1g06dcd0
await leapwork.step("Click the Add button on the System Users page", async () => {
    // Click button " Add"
    await page.getByRole('button', { name: ' Add' }).click();
}, { action: "click", relativeXpath: ".//div[2]/div[2]/div/div[2]/div[1]/button" });

// ai-studio-step-id: pwg77c0i00
await leapwork.step("Click the User Role dropdown arrow", async () => {
    // Click i
    await page.locator('.oxd-icon.bi-caret-up-fill').click();
}, { action: "click", relativeXpath: ".//div/div[2]/div/div[1]/div[2]/i" });

// ai-studio-step-id: pwq7wb4z00
await leapwork.step("Click the Status dropdown arrow to view the available options", async () => {
    // Click i
    await page.locator('.oxd-icon.bi-caret-up-fill').click();
}, { action: "click", relativeXpath: ".//div/div[2]/div/div[1]/div[2]/i" });

// ai-studio-step-id: pwyld3c200
await leapwork.step("Click the Employee Name field labeled “Type for hints...”", async () => {
    // Click textbox "Type for hints..."
    await page.getByRole('textbox', { name: 'Type for hints...' }).click();
}, { action: "click", relativeXpath: ".//div[2]/div/div[2]/div/div/input" });

// ai-studio-step-id: pwzex3ob00
await leapwork.step(`Fill the Employee Name field with "${lw__typeForHints}"`, async () => {
    // Fill textbox "Type for hints..."
    await page.getByRole('textbox', { name: 'Type for hints...' }).fill(String(lw__typeForHints));
}, { action: "input", relativeXpath: ".//div[2]/div/div[2]/div/div[1]/input" });

// ai-studio-step-id: pw1dp8ssi0
await leapwork.step("Click the Password field on the OrangeHRM user form", async () => {
    // Click textbox
    await page.getByRole('textbox').nth(3).click();
}, { action: "click", relativeXpath: ".//div[2]/div/div[1]/div/div[2]/input" });
