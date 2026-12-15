import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/design-system");
});

test("confirmation is keyboard operable and restores focus without acting on cancel", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "Remove sample item" });
  await trigger.focus();
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveCSS("outline-width", "2px");
  await page.keyboard.press("Enter");

  const dialog = page.getByRole("alertdialog");
  const cancel = dialog.getByRole("button", { name: "Cancel" });
  const confirm = dialog.getByRole("button", { name: "Remove item", exact: true });
  await expect(dialog).toHaveAccessibleName("Remove the cotton panjabi?");
  await expect(cancel).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(confirm).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(page.getByText("Sample item removed")).toHaveCount(0);

  await page.keyboard.press("Enter");
  await confirm.click();
  await expect(page.getByText("Sample item removed")).toBeVisible();
  await expect(trigger).toBeFocused();
});

test("drawer restores focus and supports native selection", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "Open filters" });
  await trigger.focus();
  await page.keyboard.press("Space");
  const drawer = page.getByRole("dialog", { name: "Filters" });
  const checkbox = drawer.getByRole("checkbox", { name: "In stock" });
  await expect(checkbox).toBeFocused();
  await page.keyboard.press("Space");
  await expect(checkbox).toBeChecked();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("field errors link to the input and preserve other fields", async ({ page }) => {
  const note = page.getByRole("textbox", { name: "Delivery note" });
  await note.fill("Call before delivery");
  await page.getByRole("button", { name: "Save preferences" }).click();
  const name = page.getByRole("textbox", { name: "Name" });
  await expect(name).toBeFocused();
  await expect(name).toHaveAccessibleDescription("Enter the name on your order. Enter your name.");
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(note).toHaveValue("Call before delivery");
  await name.fill("সায়মা রহমান");
  await page.getByRole("button", { name: "Save preferences" }).click();
  await expect(name).not.toHaveAttribute("aria-invalid", "true");
  await expect(page.getByText("Preferences saved in this preview")).toBeVisible();
});

test("reference layouts reflow from 320 to 1920px", async ({ page }) => {
  for (const width of [320, 360, 390, 640, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    await expect(page.locator("p[lang=bn]")).toContainText("৳");
    const layout = await page.evaluate(async () => {
      await document.fonts.ready;
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        bengaliFont: document.fonts.check('16px "Noto Sans Bengali Variable"', "সাজ"),
      };
    });
    expect(layout, `${width}px`).toEqual({ overflow: false, bengaliFont: true });
  }
});

test("sample and opened confirmation have no axe-detected A/AA violations", async ({ page }) => {
  const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
  await page.getByRole("textbox", { name: "Name" }).waitFor();
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([]);
  await page.getByRole("button", { name: "Remove sample item" }).click();
  await expect(page.getByRole("alertdialog")).toBeVisible();
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([]);
});
