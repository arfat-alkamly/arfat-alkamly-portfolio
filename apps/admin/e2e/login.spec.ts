import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  // Keep this smoke suite isolated from Neon Auth and all live backend services.
  await page.addInitScript(() => {
    window.fetch = async () => new Response(JSON.stringify({}), {
      status: 401,
      headers: { "content-type": "application/json" }
    });
  });
});

test("unauthenticated visitor sees the owner-only Arabic sign-in screen", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "مرحبًا بعودتك" })).toBeVisible();
  await expect(page.getByLabel("البريد الإلكتروني")).toBeVisible();
  await expect(page.getByLabel("كلمة المرور")).toBeVisible();
  await expect(page.getByText(/الدخول مخصص لمالك المنصة فقط/)).toBeVisible();
  await expect(page.getByRole("button", { name: "تسجيل الدخول" })).toBeVisible();
});

test("sign-in screen switches locale without exposing public registration", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "مرحبًا بعودتك" })).toBeVisible();
  await page.getByRole("button", { name: "English" }).click();
  await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();
  await expect(page.getByLabel("Email address")).toBeVisible();
  await expect(page.getByText(/Public registration is disabled/)).toBeVisible();
  await expect(page.getByRole("link", { name: /sign up|register/i })).toHaveCount(0);
});
