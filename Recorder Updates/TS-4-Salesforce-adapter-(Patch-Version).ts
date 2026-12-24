// @ts-nocheck
// Salesforce (fix build, e2c2c7eb9+local 2026-12-15 11:14Z)
// Generated from BrowserHostNode\src\services\recordingPipeline\builtInAdapters\salesforce\recordingAdapter.ts at e2c2c7eb9 with local changes on 2026-12-15T11:14:03.553Z.
// Do not edit. Change the source and rebuild: bun BrowserHostNode/scripts/build-recording-adapter-asset.ts salesforce
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __hasOwnProp = Object.prototype.hasOwnProperty;
function __accessProp(key) {
  return this[key];
}
var __toCommonJS = (from) => {
  var entry = (__moduleCache ??= new WeakMap).get(from), desc;
  if (entry)
    return entry;
  entry = __defProp({}, "__esModule", { value: true });
  if (from && typeof from === "object" || typeof from === "function") {
    for (var key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(entry, key))
        __defProp(entry, key, {
          get: __accessProp.bind(from, key),
          enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
        });
  }
  __moduleCache.set(from, entry);
  return entry;
};
var __moduleCache;
var __returnValue = (v) => v;
function __exportSetter(name, newValue) {
  this[name] = __returnValue.bind(null, newValue);
}
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true,
      set: __exportSetter.bind(all, name)
    });
};

// ../../Users/AMITKU~1/AppData/Local/Temp/recording-adapter-asset-5zmyDS/entry.ts
var exports_entry = {};
__export(exports_entry, {
  default: () => entry_default
});
module.exports = __toCommonJS(exports_entry);

// BrowserHostNode/src/services/recordingPipeline/builtInAdapters/common/recordingAdapterShared.ts
function getTrimmedString(value) {
  return typeof value === "string" ? value.trim() : "";
}
function getNormalizedInputType(elementInfo) {
  return typeof elementInfo?.inputType === "string" ? elementInfo.inputType.trim().toLowerCase() : typeof elementInfo?.type === "string" ? elementInfo.type.trim().toLowerCase() : "";
}
function hostnameMatches(pageUrl, fragments) {
  try {
    const { hostname } = new URL(pageUrl);
    return fragments.some((fragment) => hostname.includes(fragment));
  } catch {
    return false;
  }
}
var SALESFORCE_HOST_FRAGMENTS = [
  "salesforce.com",
  "force.com",
  "lightning.force.com",
  "salesforce-setup.com"
];
function isSalesforceHost(pageUrl, additionalFragments = []) {
  return hostnameMatches(pageUrl, [...SALESFORCE_HOST_FRAGMENTS, ...additionalFragments]);
}

// BrowserHostNode/src/services/recordingPipeline/builtInAdapters/salesforce/recordingAdapter.ts
var SALESFORCE_DROPDOWN_INTENT_METADATA_KEY = "salesforce.dropdownIntent";
var SALESFORCE_TEXTBOX_INPUT_TYPES = new Set([
  "text",
  "email",
  "search",
  "password"
]);
var FILE_ASSET_ID_PLACEHOLDER = "REPLACE_WITH_FILE_ASSET_ID";
function isSalesforceGridCheckboxAction(context) {
  const action = context.captured.action.trim().toLowerCase();
  if (action !== "click" && action !== "change") {
    return false;
  }
  const grid = context.captured.elementInfo?.grid;
  if (!grid || typeof grid !== "object" || Array.isArray(grid)) {
    return false;
  }
  const inputType = getTrimmedString(context.captured.elementInfo?.inputType || context.captured.elementInfo?.type).toLowerCase();
  const role = getTrimmedString(context.captured.elementInfo?.role).toLowerCase();
  const targetTag = getTrimmedString(context.captured.targetTag).toLowerCase();
  const className = getTrimmedString(context.captured.elementInfo?.className).toLowerCase();
  const parentClassName = getTrimmedString(context.captured.elementInfo?.parentClassName).toLowerCase();
  const relatedFieldInputType = getTrimmedString(context.captured.elementInfo?.relatedFieldInputType).toLowerCase() || getTrimmedString(context.captured.elementInfo?.previousSiblingInputType).toLowerCase();
  const relatedFieldAriaLabel = getTrimmedString(context.captured.elementInfo?.relatedFieldAriaLabel) || getTrimmedString(context.captured.elementInfo?.previousSiblingAriaLabel);
  const looksLikeCheckboxWrapper = className.includes("checkbox") || parentClassName.includes("checkbox") || className.includes("checkbox--faux") || className.includes("checkbox_faux");
  return inputType === "checkbox" || role === "checkbox" || looksLikeCheckboxWrapper && (relatedFieldInputType === "checkbox" || Boolean(relatedFieldAriaLabel));
}
function resolveSalesforceGridCheckboxState(captured) {
  const normalizedValue = (getTrimmedString(captured.elementInfo?.checkboxState) || getTrimmedString(captured.value)).toLowerCase();
  if (normalizedValue === "checked" || normalizedValue === "true") {
    return true;
  }
  if (normalizedValue === "unchecked" || normalizedValue === "false") {
    return false;
  }
  return null;
}
function isSalesforceTextboxAction(context) {
  const action = context.captured.action.trim().toLowerCase();
  if (action !== "input" && action !== "change") {
    return false;
  }
  const targetTag = getTrimmedString(context.captured.targetTag).toLowerCase();
  const elementTag = getTrimmedString(context.captured.elementInfo?.tagName).toLowerCase();
  const inputType = getTrimmedString(context.captured.elementInfo?.inputType || context.captured.elementInfo?.type).toLowerCase();
  const role = getTrimmedString(context.captured.elementInfo?.role).toLowerCase();
  if (targetTag === "input" || elementTag === "input") {
    return inputType !== "checkbox" && inputType !== "radio";
  }
  return role === "textbox" || role === "searchbox";
}
function resolveSalesforceTextboxLabel(context) {
  return getTrimmedString(context.captured.elementInfo?.fieldLabel) || getTrimmedString(context.captured.elementInfo?.ariaLabelText) || getTrimmedString(context.captured.elementInfo?.labelText) || getTrimmedString(context.captured.elementInfo?.text) || getTrimmedString(context.captured.friendlyName).replace(/^Fill\s+/i, "");
}
function resolveRecordedPlaywrightLocator(captured) {
  const rawPlaywrightMeta = captured.rawAction.playwright_meta;
  if (!rawPlaywrightMeta || typeof rawPlaywrightMeta !== "object" || Array.isArray(rawPlaywrightMeta)) {
    return "";
  }
  const playwrightLocator = getTrimmedString(rawPlaywrightMeta.playwrightLocator);
  if (!playwrightLocator) {
    return "";
  }
  return playwrightLocator.startsWith("page.") ? playwrightLocator : `page.${playwrightLocator}`;
}
function buildSalesforceTextboxHint(context) {
  if (!isSalesforceTextboxAction(context)) {
    return;
  }
  const label = resolveSalesforceTextboxLabel(context);
  const value = getTrimmedString(context.captured.value);
  const selector = getTrimmedString(context.captured.selector);
  const recordedPlaywrightLocator = resolveRecordedPlaywrightLocator(context.captured);
  if (!recordedPlaywrightLocator && !label && !selector) {
    return;
  }
  const locatorExpression = recordedPlaywrightLocator || (label ? `page.getByRole('${context.captured.elementInfo?.role === "combobox" ? "combobox" : "textbox"}', { name: ${JSON.stringify(label)}, exact: true })` : `page.locator(${JSON.stringify(selector)})`);
  return [
    "Salesforce textbox instruction:",
    "This is a Salesforce input event.",
    "Generate Playwright that targets the textbox directly.",
    "Do not use grid locators for this step.",
    "Example pattern:",
    `const textbox = ${locatorExpression};`,
    "await expect(textbox).toHaveCount(1);",
    value ? `await textbox.fill(${JSON.stringify(value)});` : "await textbox.fill('');"
  ].join(`
`);
}
function resolveSalesforceCheckboxLabel(captured) {
  return getTrimmedString(captured.elementInfo?.checkboxLabel) || getTrimmedString(captured.elementInfo?.labelText) || getTrimmedString(captured.elementInfo?.ariaLabelText) || getTrimmedString(captured.elementInfo?.nextSiblingText) || getTrimmedString(captured.elementInfo?.text) || getTrimmedString(captured.friendlyName).replace(/^Set\s+"/i, "").replace(/"\s+checkbox state$/i, "").trim();
}
function resolveSalesforceCheckboxState(captured) {
  const normalizedValue = (getTrimmedString(captured.elementInfo?.checkboxState) || getTrimmedString(captured.value)).toLowerCase();
  if (normalizedValue === "checked" || normalizedValue === "true") {
    return true;
  }
  if (normalizedValue === "unchecked" || normalizedValue === "false") {
    return false;
  }
  return null;
}
function getRawElementInfo(captured) {
  const rawElementInfo = captured.rawAction.elementInfo;
  if (!rawElementInfo || typeof rawElementInfo !== "object" || Array.isArray(rawElementInfo)) {
    return;
  }
  return rawElementInfo;
}
function shouldUseSalesforceCheckboxHint(captured) {
  const action = captured.action.trim().toLowerCase();
  if (action !== "click" && action !== "change") {
    return false;
  }
  const rawElementInfo = getRawElementInfo(captured);
  const targetTag = getTrimmedString(captured.rawAction.target ?? captured.targetTag).toLowerCase();
  const elementTagName = getTrimmedString(rawElementInfo?.tagName).toLowerCase();
  const role = getTrimmedString(rawElementInfo?.role).toLowerCase();
  const inputType = getNormalizedInputType(rawElementInfo);
  const hasExplicitCheckboxMetadata = Boolean(getTrimmedString(rawElementInfo?.checkboxLabel) || getTrimmedString(rawElementInfo?.checkboxState));
  if (inputType !== "checkbox" && role !== "checkbox") {
    return false;
  }
  return hasExplicitCheckboxMetadata || role === "checkbox" || targetTag !== "input" || elementTagName !== "input";
}
function buildSalesforceCheckboxHint(captured) {
  if (!shouldUseSalesforceCheckboxHint(captured)) {
    return;
  }
  const checkboxLabel = resolveSalesforceCheckboxLabel(captured);
  const shouldBeChecked = resolveSalesforceCheckboxState(captured);
  if (!checkboxLabel || shouldBeChecked == null) {
    return;
  }
  return [
    "Salesforce SLDS checkbox instruction:",
    `Target checkbox label: ${checkboxLabel}`,
    `Desired checkbox state: ${shouldBeChecked ? "checked" : "unchecked"}`,
    "This control uses Salesforce SLDS checkbox markup.",
    "Do not rely on setChecked() against the raw input for this control.",
    "Scope to the .slds-checkbox wrapper that contains the visible label text.",
    'Read state from the nested input[type="checkbox"].',
    "Click the associated label to change state when needed.",
    "After clicking the label, verify the checkbox input reached the desired state.",
    "Example pattern:",
    `const option = page.locator('.slds-checkbox').filter({ hasText: ${JSON.stringify(checkboxLabel)} });`,
    "await expect(option).toHaveCount(1);",
    `const checkbox = option.locator('input[type="checkbox"]');`,
    "await expect(checkbox).toHaveCount(1);",
    "const checkboxLabelNode = option.locator('label');",
    "await expect(checkboxLabelNode).toHaveCount(1);",
    `if ((await checkbox.isChecked()) !== ${shouldBeChecked ? "true" : "false"}) {`,
    "  await checkboxLabelNode.click({ force: true });",
    "}"
  ].join(`
`);
}
function stringifyCapturedElementInfo(captured) {
  if (!captured.elementInfo) {
    return;
  }
  try {
    return JSON.stringify(captured.elementInfo);
  } catch {
    return;
  }
}
function deriveDropdownTriggerSelector(captured) {
  const explicitSelector = getTrimmedString(captured.elementInfo?.dropdownTriggerSelector);
  if (explicitSelector) {
    return explicitSelector;
  }
  const selector = getTrimmedString(captured.selector);
  if (!selector) {
    return "";
  }
  return selector.replace(/(?:\s*>\s*span(?:\:nth-of-type\(\d+\))?)+$/i, "");
}
function getSalesforceOptionText(captured) {
  return getTrimmedString(captured.elementInfo?.optionText) || getTrimmedString(captured.value) || getTrimmedString(captured.elementInfo?.text) || getTrimmedString(captured.friendlyName).replace(/^Click\s+/i, "");
}
function buildSalesforceDropdownSelectionFriendlyName(dropdownLabel, optionText) {
  if (dropdownLabel) {
    return `Select "${optionText}" from the ${dropdownLabel} dropdown`;
  }
  return `Select "${optionText}" from the dropdown`;
}
function buildSalesforceDropdownIntent(interactionIntent, dropdownLabel, optionText, currentValue) {
  const payload = {
    interactionIntent,
    controlType: "dropdown",
    controlLabel: dropdownLabel || optionText || "Salesforce dropdown",
    optionText,
    currentValue
  };
  return {
    [SALESFORCE_DROPDOWN_INTENT_METADATA_KEY]: payload
  };
}
function buildSalesforceDropdownSelectionCapture(context, dropdownLabel, optionText) {
  return {
    friendlyName: buildSalesforceDropdownSelectionFriendlyName(dropdownLabel, optionText),
    value: optionText,
    elementInfo: {
      ...context.captured.elementInfo ?? {},
      selectionKind: "dropdown_option",
      role: getTrimmedString(context.captured.elementInfo?.role) || "option",
      text: optionText,
      optionText,
      dropdownLabel: dropdownLabel || undefined,
      parentRole: "combobox"
    }
  };
}
function buildSalesforceDropdownTriggerCapture(context, dropdownLabel, dropdownTriggerSelector, displayedValue) {
  return {
    selector: dropdownTriggerSelector || context.captured.selector,
    friendlyName: `Open the ${dropdownLabel} dropdown`,
    value: undefined,
    elementInfo: {
      ...context.captured.elementInfo ?? {},
      selectionKind: "dropdown_trigger",
      role: "combobox",
      ariaLabel: dropdownLabel,
      dropdownLabel,
      dropdownTriggerSelector: dropdownTriggerSelector || undefined,
      dropdownDisplayedValue: displayedValue || undefined,
      text: displayedValue || undefined,
      parentRole: undefined
    }
  };
}
function buildSalesforceDropdownOptionHint(context) {
  const intent = context.metadata[SALESFORCE_DROPDOWN_INTENT_METADATA_KEY];
  const role = getTrimmedString(context.captured.elementInfo?.role).toLowerCase();
  const parentRole = getTrimmedString(context.captured.elementInfo?.parentRole).toLowerCase();
  if (!isSalesforceDropdownOptionLike(context.captured, role, parentRole, getTrimmedString(context.captured.targetTag).toLowerCase())) {
    return;
  }
  const optionText = intent?.optionText;
  const dropdownLabel = intent?.controlLabel;
  const ctrlComboboxClick = context.captured.elementInfo?.salesforceCtrlComboboxClick === true;
  return [
    "Salesforce dropdown option instruction:",
    `Dropdown label: ${dropdownLabel}`,
    `Target option text: ${optionText}`,
    "This recorded event is an option selection, not a combobox-open action.",
    "Generate Playwright that targets the option directly.",
    "Do not generate code that only clicks the combobox for this step.",
    ...ctrlComboboxClick ? [
      "This option selection was performed with the Control key pressed.",
      "Preserve the Control modifier on the option click."
    ] : [],
    "Prefer getByRole('option', { name: optionText, exact: true }) with a uniqueness check, then click the option.",
    "Example pattern:",
    `const option = page.getByRole('option', { name: ${JSON.stringify(optionText)}, exact: true });`,
    "await expect(option).toHaveCount(1);",
    ctrlComboboxClick ? 'await option.click({ modifiers: ["Control"], force: true });' : "await option.click({ force: true });"
  ].join(`
`);
}
function buildSalesforceDropdownTriggerHint(context) {
  const intent = context.metadata[SALESFORCE_DROPDOWN_INTENT_METADATA_KEY];
  const role = getTrimmedString(context.captured.elementInfo?.role).toLowerCase();
  const parentRole = getTrimmedString(context.captured.elementInfo?.parentRole).toLowerCase();
  const targetTag = getTrimmedString(context.captured.targetTag).toLowerCase();
  const isDropdownTrigger = role === "button" || role === "combobox" || parentRole === "combobox";
  if (!isDropdownTrigger || isSalesforceDropdownOptionLike(context.captured, role, parentRole, targetTag)) {
    return;
  }
  const dropdownLabel = intent?.controlLabel;
  return [
    "Salesforce dropdown open instruction:",
    `Dropdown label: ${dropdownLabel}`,
    "This recorded event is intended to open the dropdown, not select an option.",
    "Generate Playwright that targets the button trigger directly.",
    "Do not generate code that clicks an option for this step.",
    "Example pattern:",
    `const dropdown = page.getByRole('combobox', { name: ${JSON.stringify(dropdownLabel)}, exact: true });`,
    "await dropdown.evaluate((el) => el.scrollIntoView());",
    "await dropdown.click({ force: true });"
  ].join(`
`);
}
function buildSalesforceCtrlComboboxHint(context) {
  const ctrlComboboxClick = context.captured.elementInfo?.salesforceCtrlComboboxClick === true || getTrimmedString(context.captured.elementInfo?.salesforceCtrlComboboxClick).toLowerCase() === "true";
  if (!ctrlComboboxClick) {
    return;
  }
  return [
    "Salesforce combobox multi-select instruction:",
    "This recorded combobox action was performed with the Control key pressed.",
    "Preserve the Control modifier explicitly in the generated Playwright code.",
    "Do not generate a plain click for this step.",
    'Use a click pattern such as click({ modifiers: ["Control"], force: true }) on the intended combobox option or trigger.'
  ].join(`
`);
}
function getSalesforceGridInfo(captured) {
  const grid = captured.elementInfo?.grid;
  if (!grid || typeof grid !== "object" || Array.isArray(grid)) {
    return;
  }
  return grid;
}
function buildSalesforceGridRowLocator(grid) {
  const primaryKey = getTrimmedString(grid.primaryKey);
  const primaryKeyAttributeName = getTrimmedString(grid.primaryKeyAttributeName);
  const controlName = getTrimmedString(grid.controlName);
  const gridFlavor = getTrimmedString(grid.gridFlavor);
  const rowDomIndex = getTrimmedString(grid.rowDomIndex);
  const rowIndex = typeof grid.rowIndex === "number" && Number.isFinite(grid.rowIndex) ? grid.rowIndex : undefined;
  const partnerGridRowSelector = 'table.slds-table_bordered tbody tr[class="noPrimaryRow"]:visible, table.slds-table_bordered tbody tr[class="dataRow"]:visible';
  const tableRoleGridRowSelector = 'table[role="grid"] tbody tr:visible';
  const sbTableRowSelector = `${controlName || "#datatable"} sb-table-row#tableRow`;
  const sfLeTableRowSelector = `${controlName || "#datatable"} sf-le-table-row`;
  if (!primaryKey) {
    if (rowIndex != null) {
      if (gridFlavor === "sb-table") {
        if (rowDomIndex) {
          return `page.locator('${sbTableRowSelector}[index="${rowDomIndex}"]')`;
        }
        return `page.locator('${sbTableRowSelector}').nth(${Math.max(rowIndex - 1, 0)})`;
      }
      if (gridFlavor === "sf-le-table") {
        if (rowDomIndex) {
          return `page.locator('${sfLeTableRowSelector}[data-index="${rowDomIndex}"]')`;
        }
        return `page.locator('${sfLeTableRowSelector}').nth(${Math.max(rowIndex - 1, 0)})`;
      }
      if (gridFlavor === "partner-grid") {
        return `page.locator('${partnerGridRowSelector}').nth(${Math.max(rowIndex - 1, 0)})`;
      }
      return `page.locator('${tableRoleGridRowSelector}').nth(${Math.max(rowIndex - 1, 0)})`;
    }
    return;
  }
  if (primaryKeyAttributeName === "data-row-key-value") {
    return `page.locator('${tableRoleGridRowSelector}[data-row-key-value="${primaryKey}"]')`;
  }
  if (primaryKeyAttributeName === "data-recordid") {
    return `page.locator('${tableRoleGridRowSelector}').filter({ has: page.locator('th a[data-recordid="${primaryKey}"]') })`;
  }
  if (rowIndex != null) {
    if (gridFlavor === "sb-table") {
      if (rowDomIndex) {
        return `page.locator('${sbTableRowSelector}[index="${rowDomIndex}"]')`;
      }
      return `page.locator('${sbTableRowSelector}').nth(${Math.max(rowIndex - 1, 0)})`;
    }
    if (gridFlavor === "sf-le-table") {
      if (rowDomIndex) {
        return `page.locator('${sfLeTableRowSelector}[data-index="${rowDomIndex}"]')`;
      }
      return `page.locator('${sfLeTableRowSelector}').nth(${Math.max(rowIndex - 1, 0)})`;
    }
    if (gridFlavor === "partner-grid") {
      return `page.locator('${partnerGridRowSelector}').nth(${Math.max(rowIndex - 1, 0)})`;
    }
    return `page.locator('${tableRoleGridRowSelector}').nth(${Math.max(rowIndex - 1, 0)})`;
  }
  return;
}
function buildSalesforceGridRecordIdCellCode(grid) {
  const pkAttrName = getTrimmedString(grid.primaryKeyAttributeName);
  const columnName = getTrimmedString(grid.columnName);
  if (!columnName || pkAttrName !== "data-recordid") {
    return;
  }
  const columnIndex = typeof grid.columnIndex === "number" && Number.isFinite(grid.columnIndex) ? grid.columnIndex : undefined;
  return [
    `const cellHeader = page.getByRole('columnheader', { name: ${JSON.stringify(columnName)} });`,
    "await expect(cellHeader).toHaveCount(1);",
    `const cellIndex = await cellHeader.evaluate(el => el.cellIndex) ?? ${columnIndex ?? 0};`,
    `const targetCell = row.locator('td, th').nth(cellIndex);`
  ].join(`
`);
}
function buildSalesforceGridCellLocator(grid) {
  const recordIdCellCode = buildSalesforceGridRecordIdCellCode(grid);
  if (recordIdCellCode) {
    return recordIdCellCode;
  }
  const columnName = getTrimmedString(grid.columnName);
  const cellItem = getTrimmedString(grid.cellItem);
  const cellTagName = getTrimmedString(grid.cellTagName);
  const cellField = getTrimmedString(grid.cellField);
  const cellId = getTrimmedString(grid.cellId);
  const gridFlavor = getTrimmedString(grid.gridFlavor);
  const columnIndex = typeof grid.columnIndex === "number" && Number.isFinite(grid.columnIndex) ? grid.columnIndex : undefined;
  if (gridFlavor === "sb-table") {
    if (cellTagName === "sb-table-cell-select") {
      if (cellItem) {
        return `const targetCell = row.locator('sb-table-cell-select[item=${JSON.stringify(cellItem)}]');`;
      }
      if (columnIndex != null) {
        return `const targetCell = row.locator('sb-table-cell-select[index="${columnIndex}"]');`;
      }
      return `const targetCell = row.locator('sb-table-cell-select');`;
    }
    if (cellItem) {
      return `const targetCell = row.locator('sb-table-cell[item=${JSON.stringify(cellItem)}]');`;
    }
    if (columnIndex != null) {
      return `const targetCell = row.locator('sb-table-cell[index="${columnIndex}"]');`;
    }
    return "const targetCell = row;";
  }
  if (gridFlavor === "sf-le-table") {
    if (cellId) {
      return `const targetCell = row.locator('[id=${JSON.stringify(cellId)}]');`;
    }
    if (cellField && columnIndex != null) {
      return `const targetCell = row.locator('div.sf-le-table-cell[field=${JSON.stringify(cellField)}][index="${columnIndex}"]');`;
    }
    if (cellField) {
      return `const targetCell = row.locator('div.sf-le-table-cell[field=${JSON.stringify(cellField)}]');`;
    }
    if (columnIndex != null) {
      return `const targetCell = row.locator('div.sf-le-table-cell[index="${columnIndex}"]');`;
    }
    return "const targetCell = row;";
  }
  if (columnName) {
    if (columnIndex != null) {
      const cellIndex = Math.max(columnIndex + 1, 1);
      return `const targetCell = row.locator('td[data-label=${JSON.stringify(columnName)}], th[data-label=${JSON.stringify(columnName)}], td:nth-of-type(${cellIndex}), th:nth-of-type(${cellIndex})');`;
    }
    return `const targetCell = row.locator('td[data-label=${JSON.stringify(columnName)}], th[data-label=${JSON.stringify(columnName)}]');`;
  }
  return "const targetCell = row;";
}
function buildSalesforceGridPlaywrightCode(context) {
  const action = context.captured.action.trim().toLowerCase();
  const grid = getSalesforceGridInfo(context.captured);
  if (!grid) {
    return;
  }
  const rowLocator = buildSalesforceGridRowLocator(grid);
  if (!rowLocator) {
    return;
  }
  const columnName = getTrimmedString(grid.columnName);
  const columnIndex = typeof grid.columnIndex === "number" && Number.isFinite(grid.columnIndex) ? grid.columnIndex : undefined;
  const targetCellLocator = buildSalesforceGridCellLocator(grid);
  const gridFlavor = getTrimmedString(grid.gridFlavor);
  const cellClassName = getTrimmedString(grid.cellClassName).toLowerCase();
  const inputValue = getTrimmedString(context.captured.value);
  const actionName = getTrimmedString(context.captured.elementInfo?.ariaLabel) || getTrimmedString(context.captured.elementInfo?.text) || getTrimmedString(context.captured.elementInfo?.parentTitle) || getTrimmedString(context.captured.elementInfo?.labelText) || getTrimmedString(context.captured.friendlyName).replace(/^Click\s+/i, "");
  const targetTag = getTrimmedString(context.captured.targetTag).toLowerCase();
  const parentTag = getTrimmedString(context.captured.elementInfo?.parentTag).toLowerCase() || getTrimmedString(context.captured.elementInfo?.parentTagName).toLowerCase();
  const role = getTrimmedString(context.captured.elementInfo?.role).toLowerCase();
  const className = getTrimmedString(context.captured.elementInfo?.className).toLowerCase();
  const isGridComboboxInputAction = targetTag === "input" && role === "combobox";
  const isLinkActionTarget = targetTag === "a" || role === "link" || parentTag === "a" || parentTag === "slot";
  const isButtonActionTarget = targetTag === "button" || parentTag === "button" || Boolean(getTrimmedString(context.captured.elementInfo?.parentTitle));
  const isGridCheckboxAction = isSalesforceGridCheckboxAction(context);
  const isGridRadioAction = getTrimmedString(context.captured.elementInfo?.role).toLowerCase() === "radio";
  const checkboxState = resolveSalesforceGridCheckboxState(context.captured);
  const isSfLeInputAction = gridFlavor === "sf-le-table" && (targetTag === "input" || targetTag === "textarea") && !isGridComboboxInputAction;
  const isSfLeEditableCellAction = gridFlavor === "sf-le-table" && action === "click" && (className.includes("pencil") || cellClassName.includes("editable"));
  const isSfLeBundleCaretAction = gridFlavor === "sf-le-table" && action === "click" && (className.includes("bundle-caret") || /bundle caret/i.test(getTrimmedString(context.captured.elementInfo?.ariaLabel)));
  const isActionSection = /^(action|show actions|more actions)$/i.test(columnName) || /show actions|more actions/i.test(actionName) || getTrimmedString(context.captured.elementInfo?.parentTagName).toLowerCase() === "lightning-button-menu" || getTrimmedString(context.captured.elementInfo?.parentClassName).toLowerCase().includes("row-level-action");
  const lines = [];
  lines.push(`const row = ${rowLocator};`);
  lines.push("await expect(row).toHaveCount(1);");
  if (isGridRadioAction) {
    lines.push(`const radio = row.locator('input[type="radio"]');`);
    if (checkboxState == null) {
      lines.push("await radio.click({ force: true });");
    } else {
      lines.push(`if ((await radio.isChecked()) !== ${checkboxState ? "true" : "false"}) {`);
      lines.push("  await radio.click({ force: true });");
      lines.push("}");
    }
    return lines.join(`
`);
  }
  if (isGridCheckboxAction) {
    if (getTrimmedString(grid.gridFlavor) === "sb-table") {
      lines.push(targetCellLocator);
      lines.push(`const checkbox = targetCell.getByRole('checkbox').first();`);
      lines.push("await expect(checkbox).toHaveCount(1);");
      if (checkboxState == null) {
        lines.push("await checkbox.click({ force: true });");
      } else {
        lines.push(`await checkbox.setChecked(${checkboxState ? "true" : "false"}, { force: true });`);
      }
    } else {
      lines.push(`const checkbox = row.locator('input[type="checkbox"]');`);
      if (checkboxState == null) {
        lines.push("await checkbox.click({ force: true });");
      } else {
        lines.push(`if ((await checkbox.isChecked()) !== ${checkboxState ? "true" : "false"}) {`);
        lines.push("  await checkbox.click({ force: true });");
        lines.push("}");
      }
    }
    return lines.join(`
`);
  }
  if (isSfLeInputAction) {
    lines.push(targetCellLocator);
    lines.push(`const input = targetCell.locator('input, textarea').first();`);
    lines.push("await expect(input).toHaveCount(1);");
    lines.push(`await input.fill(${JSON.stringify(inputValue)});`);
    return lines.join(`
`);
  }
  if (isGridComboboxInputAction) {
    const comboboxLabel = getTrimmedString(context.captured.elementInfo?.ariaLabelText) || getTrimmedString(context.captured.elementInfo?.ariaLabel) || getTrimmedString(context.captured.elementInfo?.labelText) || columnName.replace(/^\*/u, "").trim();
    if (getTrimmedString(grid.gridFlavor) === "partner-grid" && (action === "input" || action === "change") && comboboxLabel) {
      lines.push(`const combobox = row.getByRole('combobox', { name: ${JSON.stringify(comboboxLabel)} });`);
      lines.push("await expect(combobox).toHaveCount(1);");
      lines.push(`await combobox.fill(${JSON.stringify(inputValue)});`);
      return lines.join(`
`);
    }
    lines.push(targetCellLocator);
    lines.push(`const combobox = targetCell.locator('input[role="combobox"]');`);
    lines.push("await expect(combobox).toHaveCount(1);");
    if (action === "input" || action === "change") {
      lines.push(`await combobox.fill(${JSON.stringify(inputValue)});`);
    } else {
      lines.push("await combobox.click({ force: true });");
    }
    return lines.join(`
`);
  }
  if (isSfLeBundleCaretAction) {
    lines.push(targetCellLocator);
    lines.push(`const caret = targetCell.locator('.bundle-caret').first();`);
    lines.push("await expect(caret).toHaveCount(1);");
    lines.push("await caret.click({ force: true });");
    return lines.join(`
`);
  }
  if (isSfLeEditableCellAction) {
    lines.push(targetCellLocator);
    lines.push("await expect(targetCell).toHaveCount(1);");
    lines.push("await row.hover();");
    lines.push("await targetCell.hover();");
    lines.push(`const pencil = targetCell.locator('.pencil').first();`);
    lines.push(`if (await pencil.isVisible().catch(() => false)) {`);
    lines.push("  await pencil.click({ force: true });");
    lines.push("} else {");
    lines.push("  await targetCell.click({ force: true });");
    lines.push("}");
    return lines.join(`
`);
  }
  if (isActionSection) {
    lines.push(`const actionButton = row.getByRole('${context.captured.elementInfo?.role ?? "button"}', { name: /(?:actions|show actions|more actions)/i });`);
    lines.push("await row.hover();");
    lines.push("await actionButton.hover();");
    lines.push("await actionButton.click({ force: true });");
    return lines.join(`
`);
  }
  if (isButtonActionTarget && actionName) {
    const pkAttrName = getTrimmedString(grid.primaryKeyAttributeName);
    const editItemMatch = /^(Edit .+: Item)(?: .+)?$/u.exec(actionName);
    if (pkAttrName && pkAttrName !== "data-row-key-value" && pkAttrName === "data-recordid") {
      if (columnName) {
        lines.push(targetCellLocator);
      } else {
        lines.push(`const targetCell = row.locator('td, th').nth(${columnIndex ?? 0});`);
      }
      lines.push("await targetCell.hover();");
      if (editItemMatch) {
        lines.push(`const actionButton = targetCell.getByRole('button', { name: ${JSON.stringify(editItemMatch[1])}, exact: false });`);
      } else {
        lines.push(`const actionButton = targetCell.getByRole('button', { name: ${JSON.stringify(actionName)}, exact: true });`);
      }
      lines.push("if (await actionButton.isVisible().catch(() => false)) {");
      lines.push("  await actionButton.click({ force: true });");
      lines.push("}");
    } else {
      if (editItemMatch) {
        lines.push(`const actionButton = row.locator('button[title^=${JSON.stringify(editItemMatch[1])}]');`);
        lines.push("await row.hover();");
        lines.push("await expect(actionButton).toHaveCount(1);");
        lines.push("await actionButton.click({ force: true });");
        return lines.join(`
`);
      }
      lines.push(`const actionButton = row.getByRole('${context.captured.elementInfo?.role ?? "button"}', { name: ${JSON.stringify(actionName)}, exact: true });`);
      lines.push("await row.hover();");
      lines.push("if (await actionButton.isVisible().catch(() => false)) {");
      lines.push("  await actionButton.click({ force: true });");
      lines.push("}");
    }
    return lines.join(`
`);
  }
  if (isLinkActionTarget && actionName) {
    const targetRole = role === "button" ? "button" : "link";
    lines.push(`const targetLink = row.getByRole('${targetRole}', { name: ${JSON.stringify(actionName)}, exact: true });`);
    lines.push("await row.hover();");
    lines.push("if (await targetLink.isVisible().catch(() => false)) {");
    lines.push("  await targetLink.click({ force: true });");
    lines.push("}");
    return lines.join(`
`);
  }
  if (columnName) {
    const isClickOrInputAction = action === "click" || action === "input" || action === "change";
    const interactionLine = action === "click" || action === "change" ? "await cellElement.click();" : `await cellElement.fill(${JSON.stringify(inputValue)});`;
    if (isClickOrInputAction && role && actionName) {
      return [
        ...lines,
        targetCellLocator,
        `const cellElement = targetCell.getByRole('${role}', { name: ${JSON.stringify(actionName)} });`,
        "await expect(cellElement).toHaveCount(1);",
        interactionLine
      ].join(`
`);
    }
    const recordedLocator = resolveRecordedPlaywrightLocator(context.captured);
    if (recordedLocator) {
      return [
        `const cellElement = ${recordedLocator};`,
        "await expect(cellElement).toHaveCount(1);",
        interactionLine
      ].join(`
`);
    }
    return [...lines, targetCellLocator, "await targetCell.hover();"].join(`
`);
  }
  return;
}
function buildExpandHint(context) {
  const rawElementInfo = context.captured.elementInfo;
  if (!rawElementInfo) {
    return;
  }
  const actionText = getTrimmedString(rawElementInfo.text) || getTrimmedString(rawElementInfo.labelText) || getTrimmedString(context.captured.friendlyName).replace(/^Click\s+/i, "");
  const parentClassName = getTrimmedString(rawElementInfo.parentClassName).toLowerCase();
  const parentTagName = getTrimmedString(rawElementInfo.parentTagName).toLowerCase();
  const targetTag = getTrimmedString(context.captured.targetTag).toLowerCase();
  const isExpander = targetTag === "button" && (/(^|\s)(slds-tree__item|slds-tree)(\s|$)/i.test(parentClassName) || /expand|collapse/i.test(actionText));
  if (!isExpander) {
    return;
  }
  const treeItemLabel = getTrimmedString(rawElementInfo.labelText || rawElementInfo.parentTitle || rawElementInfo.parentText);
  const isExpandAction = /expand/i.test(actionText);
  const isCollapseAction = /collapse/i.test(actionText);
  const desiredExpandedState = isExpandAction && !isCollapseAction ? "true" : "false";
  const requiredButtonState = isExpandAction && !isCollapseAction ? "Expand" : "Collapse";
  return [
    "Salesforce tree Expander instruction:",
    `This recorded action is a tree/disclosure Expander for ${treeItemLabel || "a tree item"}.`,
    "Scope the click to the tree item container, read the Expander button state first, and only click when the current expanded state does not already match the intended action.",
    `Desired expanded state after the click: ${desiredExpandedState}.`,
    'Prefer a locator shaped like page.locator(`ul[aria-label="Setup Tree"] li[aria-label="..."][aria-expanded]`) and then find the toggle button inside that item.',
    "Example pattern:",
    `const treeItem = page.locator('ul[aria-label="Setup Tree"] li[aria-label=${JSON.stringify(treeItemLabel)}][aria-expanded]');`,
    `const ExpanderButton = treeItem.locator('button');`,
    "const currentExpandedState = (await ExpanderButton.textContent())?.trim();",
    `if (currentExpandedState === ${JSON.stringify(requiredButtonState)}) {`,
    "  await ExpanderButton.click({ force: true });",
    "}"
  ].join(`
`);
}
function hasSalesforceOptionSemanticsInElementInfo(captured) {
  const elementInfo = captured.elementInfo;
  if (!elementInfo) {
    return false;
  }
  const parentPreviousSiblingClassName = getTrimmedString(elementInfo.parentPreviousSiblingClassName).toLowerCase();
  if (parentPreviousSiblingClassName.includes("option")) {
    return true;
  }
  return Object.entries(elementInfo).some(([key, value]) => {
    if (typeof value !== "string") {
      return false;
    }
    const normalizedKey = key.trim().toLowerCase();
    const normalizedValue = value.trim().toLowerCase();
    if (!normalizedValue) {
      return false;
    }
    if (normalizedKey.includes("role")) {
      return normalizedValue === "option";
    }
    if (normalizedKey.includes("tag")) {
      return normalizedValue === "option" || normalizedValue.includes("combobox-item");
    }
    if (normalizedKey.includes("class")) {
      return normalizedValue.includes("option") || normalizedValue.includes("listbox");
    }
    return normalizedValue === "option";
  });
}
function isSalesforceDropdownOptionLike(captured, role, parentRole, targetTag) {
  return role === "option" || parentRole === "option" || targetTag === "option" || hasSalesforceOptionSemanticsInElementInfo(captured);
}
function resolveSalesforceDropdownLabel(context, role, parentRole) {
  const explicitDropdownLabel = getTrimmedString(context.captured.elementInfo?.dropdownLabel);
  if (explicitDropdownLabel) {
    return explicitDropdownLabel;
  }
  const parentAriaLabel = getTrimmedString(context.captured.elementInfo?.parentAriaLabel);
  if (parentAriaLabel) {
    return parentAriaLabel;
  }
  if (!isSalesforceDropdownOptionLike(context.captured, role, parentRole, getTrimmedString(context.captured.targetTag).toLowerCase())) {
    return getTrimmedString(context.captured.elementInfo?.ariaLabel);
  }
  return "";
}
function isSalesforceDropdownTriggerLike(context, role, parentRole, parentTag, dropdownTriggerSelector) {
  const targetTag = getTrimmedString(context.captured.targetTag).toLowerCase();
  const elementTag = getTrimmedString(context.captured.elementInfo?.tagName).toLowerCase();
  const selector = getTrimmedString(context.captured.selector).toLowerCase();
  const selectorLooksLikeCombobox = dropdownTriggerSelector.toLowerCase().includes("combobox") || selector.includes("combobox") || role === "combobox" || parentRole === "combobox";
  const isButtonLike = elementTag === "button" || targetTag === "button" || parentTag === "button" || role === "combobox" || parentRole === "combobox";
  return isButtonLike && selectorLooksLikeCombobox;
}
function isSalesforceFileChooserUpload(context) {
  if (context.captured.action.trim().toLowerCase() !== "click") {
    return false;
  }
  const elementInfo = context.captured.elementInfo;
  if (!elementInfo || elementInfo.salesforceCustomFileUpload !== true || elementInfo.nativeFilePicker === true) {
    return false;
  }
  const inputType = getNormalizedInputType(elementInfo);
  const targetTag = getTrimmedString(context.captured.targetTag).toLowerCase();
  const elementTagName = getTrimmedString(elementInfo.tagName).toLowerCase();
  return inputType === "file" && (targetTag === "input" || elementTagName === "input");
}
function buildSalesforceFileChooserUploadCode(context) {
  if (!isSalesforceFileChooserUpload(context)) {
    return;
  }
  const elementInfo = context.captured.elementInfo;
  const triggerLocator = getTrimmedString(elementInfo?.fileUploadTriggerLocator);
  if (!triggerLocator) {
    return;
  }
  const fileAssetId = getTrimmedString(elementInfo?.fileAssetDisplayId) || getTrimmedString(elementInfo?.fileAssetId);
  const downloadedFileName = getTrimmedString(elementInfo?.downloadedFileName);
  const fileExpression = downloadedFileName ? `leapwork.files.downloadedPath(${JSON.stringify(downloadedFileName)})` : `leapwork.files.path(${JSON.stringify(fileAssetId || FILE_ASSET_ID_PLACEHOLDER)})`;
  const lines = [];
  if (!downloadedFileName && !fileAssetId) {
    lines.push(`// TODO: replace '${FILE_ASSET_ID_PLACEHOLDER}' with your test-data File asset id.`);
  }
  lines.push(`const fileChooser = page.waitForEvent('filechooser');`);
  lines.push(`await ${triggerLocator}.click();`);
  lines.push(`await (await fileChooser).setFiles(${fileExpression});`);
  return lines.join(`
`);
}
function createSalesforceRecordingAdapter(additionalDomains = []) {
  return {
    id: "salesforce",
    displayName: "Salesforce",
    priority: 100,
    hostFragments: [...SALESFORCE_HOST_FRAGMENTS, ...additionalDomains],
    additionalEvents: [],
    matches: (context) => {
      return isSalesforceHost(context.captured.pageUrl, additionalDomains);
    },
    filterEvent: async (context, base, next) => {
      const targetTag = getTrimmedString(context.captured.targetTag).toLowerCase();
      const elementTagName = getTrimmedString(context.captured.elementInfo?.tagName).toLowerCase();
      const inputType = getNormalizedInputType(context.captured.elementInfo);
      const role = getTrimmedString(context.captured.elementInfo?.role).toLowerCase();
      const action = context.captured.action.trim().toLowerCase();
      const isInputTag = targetTag === "input" || elementTagName === "input";
      if (action === "input") {
        context.cancelled = true;
        Object.assign(context.metadata, {
          ignoredReason: "salesforce_input_event_test",
          ignoredMatchReason: "all_input_events_ignored_for_testing"
        });
        return;
      }
      if (action === "click" && isInputTag && SALESFORCE_TEXTBOX_INPUT_TYPES.has(inputType) && role !== "combobox" && !context.captured.elementInfo?.salesforceComboboxClick && !context.captured.elementInfo?.salesforceDatePicker) {
        context.cancelled = true;
        Object.assign(context.metadata, {
          ignoredReason: "salesforce_textbox_click",
          ignoredMatchReason: "input_textbox_click"
        });
        return;
      }
      await base(context);
      await next();
    },
    transformCapturedEvent: async (context, base, next) => {
      const action = context.captured.action.trim().toLowerCase();
      const role = getTrimmedString(context.captured.elementInfo?.role).toLowerCase();
      const parentRole = getTrimmedString(context.captured.elementInfo?.parentRole).toLowerCase();
      const parentTag = getTrimmedString(context.captured.elementInfo?.parentTag).toLowerCase();
      const targetTag = getTrimmedString(context.captured.targetTag).toLowerCase();
      const dropdownLabel = resolveSalesforceDropdownLabel(context, role, parentRole);
      const dropdownTriggerSelector = deriveDropdownTriggerSelector(context.captured);
      const dropdownDisplayedValue = getTrimmedString(context.captured.elementInfo?.dropdownDisplayedValue) || getTrimmedString(context.captured.value) || getTrimmedString(context.captured.elementInfo?.text);
      const optionText = getSalesforceOptionText(context.captured);
      const isOptionLike = isSalesforceDropdownOptionLike(context.captured, role, parentRole, targetTag);
      if (action === "click" && optionText && isOptionLike) {
        Object.assign(context.captured, buildSalesforceDropdownSelectionCapture(context, dropdownLabel, optionText));
        Object.assign(context.metadata, buildSalesforceDropdownIntent("select_dropdown_option", dropdownLabel, optionText));
        await base(context);
        await next();
        return;
      }
      if (action === "click" && dropdownLabel && !isOptionLike && isSalesforceDropdownTriggerLike(context, role, parentRole, parentTag, dropdownTriggerSelector)) {
        Object.assign(context.captured, buildSalesforceDropdownTriggerCapture(context, dropdownLabel, dropdownTriggerSelector, dropdownDisplayedValue));
        Object.assign(context.metadata, buildSalesforceDropdownIntent("open_dropdown", dropdownLabel, undefined, dropdownDisplayedValue || undefined));
        await base(context);
        await next();
        return;
      }
      await base(context);
      await next();
    },
    onRecordingStepGeneratePlaywright: async (context, base, next) => {
      const action = context.captured.action.trim().toLowerCase();
      if (action === "validate" || action === "get_value") {
        await base(context);
        await next();
        return;
      }
      const fileChooserUploadCode = buildSalesforceFileChooserUploadCode(context);
      if (fileChooserUploadCode) {
        context.generatedPlaywrightCode = fileChooserUploadCode;
        context.finalStep.playwrightCode = fileChooserUploadCode;
        context.finalStep.description = context.finalStep.description || context.finalStep.friendlyName || context.finalStep.title;
        await next();
        return;
      }
      const elementInfoBefore = context.params.elementInfo;
      appendSalesforceAnchorNavigationHint(context);
      appendSalesforceTextboxHint(context);
      appendSalesforceFilterPopupButtonHint(context);
      appendSalesforceCheckboxHint(context);
      appendExpandHint(context);
      appendSalesforceCtrlComboboxHint(context);
      const gridCode = buildSalesforceGridPlaywrightCode(context);
      if (gridCode) {
        context.generatedPlaywrightCode = gridCode;
        context.finalStep.playwrightCode = gridCode;
        context.finalStep.description = context.finalStep.description || context.finalStep.friendlyName || context.finalStep.title;
        await next();
        return;
      }
      appendSalesforceDropdownTriggerHint(context);
      appendSalesforceDropdownOptionHint(context);
      if (context.params.elementInfo !== elementInfoBefore) {
        context.metadata.salesforceHintsAppended = true;
      }
      await base(context);
      await next();
    },
    preferLlmOverNative: (context) => {
      const action = context.captured.action.trim().toLowerCase();
      if (action === "validate" || action === "get_value") {
        return false;
      }
      if (context.captured.elementInfo?.salesforceDatePicker === true) {
        return false;
      }
      const isSelectTag = context.captured.targetTag?.trim().toLowerCase() === "select";
      if (isSelectTag) {
        return true;
      }
      const inputType = getTrimmedString(context.captured.elementInfo?.inputType || context.captured.elementInfo?.type).toLowerCase();
      const role = getTrimmedString(context.captured.elementInfo?.role).toLowerCase();
      const targetTag = getTrimmedString(context.captured.targetTag).toLowerCase();
      const isCheckbox = inputType === "checkbox" || role === "checkbox" || targetTag === "input" && inputType === "checkbox";
      if (isCheckbox) {
        return true;
      }
      return context.metadata?.salesforceHintsAppended === true;
    }
  };
}
function appendSalesforceCheckboxHint(context) {
  if (isSalesforceGridCheckboxAction(context)) {
    return;
  }
  const checkboxHint = buildSalesforceCheckboxHint(context.captured);
  if (!checkboxHint) {
    return;
  }
  const baseElementInfo = stringifyCapturedElementInfo(context.captured);
  const salesforceElementInfo = baseElementInfo?.trim() ? `${baseElementInfo}

${checkboxHint}` : checkboxHint;
  context.defaultParams.elementInfo = salesforceElementInfo;
  context.params.elementInfo = salesforceElementInfo;
}
function appendSalesforceTextboxHint(context) {
  const textboxHint = buildSalesforceTextboxHint(context);
  if (!textboxHint) {
    return;
  }
  context.defaultParams.elementInfo = context.defaultParams.elementInfo?.trim() ? `${context.defaultParams.elementInfo}

${textboxHint}` : textboxHint;
  context.params.elementInfo = context.params.elementInfo?.trim() ? `${context.params.elementInfo}

${textboxHint}` : textboxHint;
}
function appendSalesforceAnchorNavigationHint(context) {
  const timeoutMs = context.captured.elementInfo?.anchorNavigationTimeout;
  if (typeof timeoutMs !== "number" || timeoutMs <= 0) {
    return;
  }
  const recordedPlaywrightLocator = resolveRecordedPlaywrightLocator(context.captured);
  const role = getTrimmedString(context.captured.elementInfo?.role);
  const selector = getTrimmedString(context.captured.selector);
  const label = getTrimmedString(context.captured.elementInfo?.ariaLabelText) || getTrimmedString(context.captured.elementInfo?.labelText) || getTrimmedString(context.captured.elementInfo?.text) || getTrimmedString(context.captured.friendlyName).replace(/^Click\s+/i, "");
  const locatorExpression = recordedPlaywrightLocator || (label ? `page.getByRole('${role || "link"}', { name: ${JSON.stringify(label)} })` : `page.locator(${JSON.stringify(selector)})`);
  const hint = [
    "Anchor navigation instruction:",
    "This click triggers an anchor-based navigation that may cause a page transition.",
    "Use Promise.all to wait for the navigation to complete:",
    "Example pattern:",
    `await Promise.all([`,
    `    page.waitForTimeout(${timeoutMs}),`,
    `    ${locatorExpression}.click(),`,
    `]);`
  ].join(`
`);
  context.defaultParams.elementInfo = context.defaultParams.elementInfo?.trim() ? `${context.defaultParams.elementInfo}

${hint}` : hint;
  context.params.elementInfo = context.params.elementInfo?.trim() ? `${context.params.elementInfo}

${hint}` : hint;
}
function appendSalesforceFilterPopupButtonHint(context) {
  if (!context.captured.elementInfo?.IsFilterPopupButton) {
    return;
  }
  const buttonLabel = resolveSalesforceTextboxLabel(context);
  const selector = getTrimmedString(context.captured.selector);
  const exampleLine = buttonLabel ? `await filterEditor.getByRole('button', { name: ${JSON.stringify(buttonLabel)} }).click();` : selector ? `await filterEditor.locator(${JSON.stringify(selector)}).click();` : "await filterEditor.getByRole('button').click();";
  const hint = [
    "Salesforce filter save button instruction:",
    "The target save button is inside a filter pop-up with multiple save buttons on the page.",
    "Scope the button lookup within the filter editor to avoid ambiguity.",
    "Example pattern:",
    "const filterEditor = page.locator('lst-base-filter-expression-editor');",
    exampleLine
  ].join(`
`);
  context.defaultParams.elementInfo = context.defaultParams.elementInfo?.trim() ? `${context.defaultParams.elementInfo}

${hint}` : hint;
  context.params.elementInfo = context.params.elementInfo?.trim() ? `${context.params.elementInfo}

${hint}` : hint;
}
function appendExpandHint(context) {
  const treeToggleHint = buildExpandHint(context);
  if (!treeToggleHint) {
    return;
  }
  context.defaultParams.elementInfo = context.defaultParams.elementInfo?.trim() ? `${context.defaultParams.elementInfo}

${treeToggleHint}` : treeToggleHint;
  context.params.elementInfo = context.params.elementInfo?.trim() ? `${context.params.elementInfo}

${treeToggleHint}` : treeToggleHint;
}
function appendSalesforceDropdownOptionHint(context) {
  const optionHint = buildSalesforceDropdownOptionHint(context);
  if (!optionHint) {
    return;
  }
  context.defaultParams.elementInfo = context.defaultParams.elementInfo?.trim() ? `${context.defaultParams.elementInfo}

${optionHint}` : optionHint;
  context.params.elementInfo = context.params.elementInfo?.trim() ? `${context.params.elementInfo}

${optionHint}` : optionHint;
}
function appendSalesforceDropdownTriggerHint(context) {
  const triggerHint = buildSalesforceDropdownTriggerHint(context);
  if (!triggerHint) {
    return;
  }
  context.defaultParams.elementInfo = context.defaultParams.elementInfo?.trim() ? `${context.defaultParams.elementInfo}

${triggerHint}` : triggerHint;
  context.params.elementInfo = context.params.elementInfo?.trim() ? `${context.params.elementInfo}

${triggerHint}` : triggerHint;
}
function appendSalesforceCtrlComboboxHint(context) {
  const selectionKind = getTrimmedString(context.captured.elementInfo?.selectionKind).toLowerCase();
  if (selectionKind === "dropdown_option") {
    return;
  }
  const ctrlComboboxHint = buildSalesforceCtrlComboboxHint(context);
  if (!ctrlComboboxHint) {
    return;
  }
  context.defaultParams.elementInfo = context.defaultParams.elementInfo?.trim() ? `${context.defaultParams.elementInfo}

${ctrlComboboxHint}` : ctrlComboboxHint;
  context.params.elementInfo = context.params.elementInfo?.trim() ? `${context.params.elementInfo}

${ctrlComboboxHint}` : ctrlComboboxHint;
}

// ../../Users/AMITKU~1/AppData/Local/Temp/recording-adapter-asset-5zmyDS/entry.ts
var adapter = createSalesforceRecordingAdapter([]);
var entry_default = { ...adapter, displayName: "Salesforce (fix build, e2c2c7eb9+local 2026-12-15 11:14Z)" };
