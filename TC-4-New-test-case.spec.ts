import { leapwork } from "./leapwork";

leapwork.variables.set("emailPhoneOrSkype", "de", leapwork.storage.LOCAL);
const lw__emailPhoneOrSkype = leapwork.variables.get("emailPhoneOrSkype", leapwork.storage.LOCAL) as string;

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

// ai-studio-step-id: pw1p7753w0
await leapwork.step("Click the email, phone, or Skype field on the Microsoft sign-in page", async () => {
    // Click textbox "Enter your email, phone, or Skype."
    await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"i0116\"]" });

// ai-studio-step-id: pw1d5qi700
await leapwork.step(`Fill the email, phone, or Skype field with "${lw__emailPhoneOrSkype}"`, async () => {
    // Fill textbox "Enter your email, phone, or Skype."
    await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).fill(String(lw__emailPhoneOrSkype));
}, { action: "input", relativeXpath: "//*[@id=\"i0116\"]" });

// ai-studio-step-id: pwrmobkq00
await leapwork.step("Click the Email, phone, or Skype field on the sign-in page", async () => {
    // Click textbox "Enter your email, phone, or Skype."
    await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"i0116\"]" });

// ai-studio-step-id: pw15kl1fl0
await leapwork.step("Click the Email, phone, or Skype field on the sign-in page", async () => {
    // Click textbox "Enter your email, phone, or Skype."
    await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"i0116\"]" });

// ai-studio-step-id: pw18k4fke0
await leapwork.step("Press Tab to move to the next sign-in field", async () => {
    // Press Tab on element
    await page.keyboard.press("Tab");
}, { action: "keydown" });

// ai-studio-step-id: pw73me0900
await leapwork.step(`Fill the email field with "${lw__emailPhoneOrSkype}"`, async () => {
    // Change textbox "Enter your email, phone, or Skype."
    await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).fill(String(lw__emailPhoneOrSkype));
}, { action: "input", relativeXpath: "//*[@id=\"i0116\"]" });

// ai-studio-step-id: pw1vt4n0a0
await leapwork.step("Click the email, phone, or Skype field on the Microsoft sign-in page", async () => {
    // Click textbox "Enter your email, phone, or Skype."
    await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"i0116\"]" });

// ai-studio-step-id: pwpsb7tz00
await leapwork.step("Press Tab on the sign-in page", async () => {
    // Press Tab on element
    await page.keyboard.press("Tab");
}, { action: "keydown" });

// ai-studio-step-id: pw4c0g8k00
await leapwork.step("Click the email, phone, or Skype field on the Microsoft sign-in page", async () => {
    // Click textbox "Enter your email, phone, or Skype."
    await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"i0116\"]" });

// ai-studio-step-id: pw1yb4ebr0
await leapwork.step(`Fill the email, phone, or Skype field with "${lw__emailPhoneOrSkype}"`, async () => {
    // Fill textbox "Enter your email, phone, or Skype."
    await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).fill(String(lw__emailPhoneOrSkype));
}, { action: "input", relativeXpath: "//*[@id=\"i0116\"]" });

// ai-studio-step-id: pw8jst4700
await leapwork.step("Click the Email, phone, or Skype field on the sign-in page", async () => {
    // Click textbox "Enter your email, phone, or Skype."
    await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"i0116\"]" });

// ai-studio-step-id: pw1a3siyw0
await leapwork.step(`Fill the email, phone, or Skype field with "${lw__emailPhoneOrSkype}"`, async () => {
    // Change textbox "Enter your email, phone, or Skype."
    await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).fill(String(lw__emailPhoneOrSkype));
}, { action: "change", relativeXpath: "//*[@id=\"i0116\"]" });

// ai-studio-step-id: pwyohux900
await leapwork.step("Click the \"Email, phone, or Skype\" field on the Microsoft sign-in page", async () => {
    // Click textbox "Enter your email, phone, or Skype."
    await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"i0116\"]" });

// ai-studio-step-id: pw12afix00
await leapwork.step("Press Tab on the Microsoft account sign-in page", async () => {
    // Press Tab on element
    await page.keyboard.press("Tab");
}, { action: "keydown" });

// ai-studio-step-id: pw5tupjn00
await leapwork.step("Click the email, phone, or Skype field on the sign-in page", async () => {
    // Click textbox "Enter your email, phone, or Skype."
    await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"i0116\"]" });

// ai-studio-step-id: pw11knqgi0
await leapwork.step("Click the “Enter your email, phone, or Skype” field on the sign-in page", async () => {
    // Click textbox "Enter your email, phone, or Skype."
    await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"i0116\"]" });

// ai-studio-step-id: pweub3xd00
await leapwork.step("Right-click the email, phone, or Skype field on the Microsoft sign-in page", async () => {
    // Right-click textbox "Enter your email, phone, or Skype."
    await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).click({ button: 'right' });
}, { action: "click", relativeXpath: "//*[@id=\"i0116\"]" });
