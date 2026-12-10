import { leapwork } from "./leapwork";

leapwork.variables.set("firstName", "test", leapwork.storage.LOCAL);
const lw__firstName = leapwork.variables.get("firstName", leapwork.storage.LOCAL) as string;

leapwork.variables.set("lastName", "last", leapwork.storage.LOCAL);
const lw__lastName = leapwork.variables.get("lastName", leapwork.storage.LOCAL) as string;

leapwork.variables.set("email", "testlast@gmail.com", leapwork.storage.LOCAL);
const lw__email = leapwork.variables.get("email", leapwork.storage.LOCAL) as string;

leapwork.variables.set("companyName", "leapwork", leapwork.storage.LOCAL);
const lw__companyName = leapwork.variables.get("companyName", leapwork.storage.LOCAL) as string;

leapwork.variables.set("jobTitle", "qa", leapwork.storage.LOCAL);
const lw__jobTitle = leapwork.variables.get("jobTitle", leapwork.storage.LOCAL) as string;

leapwork.variables.set("countryRegion", "India", leapwork.storage.LOCAL);
const lw__countryRegion = leapwork.variables.get("countryRegion", leapwork.storage.LOCAL) as string;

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

// Click button "Accept all"
// ai-studio-step-id: pwf95ma800
await leapwork.step("Click the “Accept all” button to accept cookies", async () => {
    
    await page.getByRole('button', { name: 'Accept all' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"onetrust-accept-btn-handler\"]" });

// Click link "SOLUTIONS"
// ai-studio-step-id: pwwe3fr100
await leapwork.step("Click the SOLUTIONS link in the navigation menu", async () => {
    
    await page.getByRole('link', { name: 'SOLUTIONS', exact: true }).click();
}, { action: "click", relativeXpath: ".//nav/div/ul/li[2]/div/a" });

 // Click link "CUSTOMER STORIES"
// ai-studio-step-id: pw163oeik0
await leapwork.step("Click the CUSTOMER STORIES link in the navigation menu", async () => {
   
    await page.getByRole('link', { name: 'CUSTOMER STORIES', exact: true }).click();
}, { action: "click", relativeXpath: ".//nav/div/ul/li[3]/div/a" });

 // Click link "KNOWLEDGE HUB"
// ai-studio-step-id: pwupquid00
await leapwork.step("Click the KNOWLEDGE HUB link in the navigation menu", async () => {
   
    await page.getByRole('link', { name: 'KNOWLEDGE HUB' }).click();
}, { action: "click", relativeXpath: ".//nav/div/ul/li[4]/div/a" });

// Click span
// ai-studio-step-id: pwvc1axg00
await leapwork.step("Click the BOOK A DEMO link in the website header", async () => {
    // Click span
    await page.getByRole('link', { name: 'BOOK A DEMO', exact: true }).click();
}, { action: "click", relativeXpath: ".//div/div/div[3]/div[3]/a/span" });

// Click textbox "First Name*"
// ai-studio-step-id: pwnjuu3b00
await leapwork.step("Click the First Name field in the demo booking form", async () => {
    
    await page.getByRole('textbox', { name: 'First Name*' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"7fd07d07-2d22-43e3-a0aa-f19c94a7bc60-6-input\"]" });

 // Fill textbox "First Name*"
// ai-studio-step-id: pw18cdpui0
await leapwork.step(`Fill the First Name field with "${lw__firstName}" on the Book a Demo form`, async () => {
   
    await page.getByRole('textbox', { name: 'First Name*' }).fill(String(lw__firstName));
}, { action: "input", relativeXpath: "//*[@id=\"7fd07d07-2d22-43e3-a0aa-f19c94a7bc60-6-input\"]" });

 // Click textbox "Last Name*"
// ai-studio-step-id: pw1sdq4100
await leapwork.step("Click the Last Name field in the Book a Demo form", async () => {
   
    await page.getByRole('textbox', { name: 'Last Name*' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"7fd07d07-2d22-43e3-a0aa-f19c94a7bc60-5-input\"]" });

// Fill textbox "Last Name*"
// ai-studio-step-id: pw12a835m0
await leapwork.step(`Fill the Last Name field with "${lw__lastName}" on the Book a Demo form`, async () => {
    
    await page.getByRole('textbox', { name: 'Last Name*' }).fill(String(lw__lastName));
}, { action: "input", relativeXpath: "//*[@id=\"7fd07d07-2d22-43e3-a0aa-f19c94a7bc60-5-input\"]" });

// Click textbox "Email*"
// ai-studio-step-id: pw1peyckh0
await leapwork.step("Click the Email field in the Book Your Personalized Demo form", async () => {
    
    await page.getByRole('textbox', { name: 'Email*' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"7fd07d07-2d22-43e3-a0aa-f19c94a7bc60-3-input\"]" });

// Fill textbox "Email*"
// ai-studio-step-id: pw1mq59410
await leapwork.step(`Fill the Email field with "${lw__email}" on the Book a Demo form`, async () => {
    
    await page.getByRole('textbox', { name: 'Email*' }).fill(String(lw__email));
}, { action: "input", relativeXpath: "//*[@id=\"7fd07d07-2d22-43e3-a0aa-f19c94a7bc60-3-input\"]" });

// Click textbox "Company Name*"
// ai-studio-step-id: pwelkvvc00
await leapwork.step("Click the Company Name* field in the demo booking form", async () => {
    
    await page.getByRole('textbox', { name: 'Company Name*' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"7fd07d07-2d22-43e3-a0aa-f19c94a7bc60-1944933671054-input\"]" });


// ai-studio-step-id: pwq29rvv00
await leapwork.step(`Fill the Company Name field with "${lw__companyName}"`, async () => {
   
    await page.getByRole('textbox', { name: 'Company Name*' }).fill(String(lw__companyName));
}, { action: "input", relativeXpath: "//*[@id=\"7fd07d07-2d22-43e3-a0aa-f19c94a7bc60-1944933671054-input\"]" });

 // Click textbox "Job Title*"
// ai-studio-step-id: pw12w513y0
await leapwork.step("Click the Job Title field in the demo booking form", async () => {
   
    await page.getByRole('textbox', { name: 'Job Title*' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"7fd07d07-2d22-43e3-a0aa-f19c94a7bc60-3104215963590-input\"]" });

// Fill textbox "Job Title*"
// ai-studio-step-id: pw1htrhpn0
await leapwork.step(`Fill the Job Title field with "${lw__jobTitle}" on the Book a Demo form`, async () => {
    
    await page.getByRole('textbox', { name: 'Job Title*' }).fill(String(lw__jobTitle));
}, { action: "input", relativeXpath: "//*[@id=\"7fd07d07-2d22-43e3-a0aa-f19c94a7bc60-3104215963590-input\"]" });

 // Click textbox "Country/Region*"
// ai-studio-step-id: pw7dou5u00
await leapwork.step("Click the Country/Region field in the demo booking form", async () => {
   
    await page.getByRole('textbox', { name: 'Country/Region*' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"7fd07d07-2d22-43e3-a0aa-f19c94a7bc60-2821831084213-input\"]" });

// Fill textbox "Country/Region*"
// ai-studio-step-id: pw8fm5dv00
await leapwork.step(`Fill the Country/Region field with "${lw__countryRegion}" on the Book a Demo form`, async () => {
    
    await page.getByRole('textbox', { name: 'Country/Region*' }).fill(String(lw__countryRegion));
}, { action: "input", relativeXpath: "//*[@id=\"7fd07d07-2d22-43e3-a0aa-f19c94a7bc60-2821831084213-input\"]" });

  // Check checkbox "I agree to receive other communications from Leapwork."
// ai-studio-step-id: pw177vnvm0
await leapwork.step("Set \"I agree to receive other communications from Leapwork.\" checkbox", async () => {
  
    await page.getByRole('checkbox', { name: 'I agree to receive other' }).check();
}, { action: "click", relativeXpath: "//*[@id=\"7fd07d07-2d22-43e3-a0aa-f19c94a7bc60-2904389707373-ic-3588809608-cc-input\"]" });

// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork // Leapwork 
// Leapwork // Leapwork // Leapwork // Leapwork 




















