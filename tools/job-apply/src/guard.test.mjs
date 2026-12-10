import { test } from "node:test";
import assert from "node:assert/strict";
import { FORBIDDEN_BUTTON } from "./browser.mjs";

// This tool fills applications and saves them as drafts. It must never send one.
test("every wording LinkedIn uses to send an application is refused", () => {
  for (const label of [
    "Submit application",
    "submit application",
    "Submit",
    "Apply",
    "Send application",
    " Submit Application ".trim(),
  ]) {
    assert.ok(FORBIDDEN_BUTTON.test(label), `must refuse: ${label}`);
  }
});

test("the buttons that only move through the form are allowed", () => {
  for (const label of ["Next", "Continue", "Review", "Review your application", "Back", "Save", "Discard"]) {
    assert.ok(!FORBIDDEN_BUTTON.test(label), `must allow: ${label}`);
  }
});
