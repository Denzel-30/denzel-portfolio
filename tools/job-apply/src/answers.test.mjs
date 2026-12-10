import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveAnswer, pickOption, normalize } from "./answers.mjs";

const profile = {
  yearsExperience: 3,
  yearsExperienceByTool: { figma: 3, "design systems": 2, design: 4, react: 0 },
  workAuthorized: "Yes",
  requiresSponsorship: "No",
  willingToRelocate: "No",
  noticePeriodDays: 30,
  salaryExpectation: "90000",
  salaryCurrency: "PHP",
  website: "https://denzelescoto.site",
  gender: "SKIP",
  disabilityStatus: "SKIP",
  coverBlurb: "",
  rules: [{ match: "years.*react", answer: "1" }],
};

const text = { kind: "text" };
const number = { kind: "number" };

test("sponsorship and authorization are not confused", () => {
  assert.equal(resolveAnswer("Will you now or in the future require sponsorship?", text, profile).value, "No");
  assert.equal(resolveAnswer("Are you legally authorized to work in this country?", text, profile).value, "Yes");
});

test("years questions pick the most specific tool", () => {
  assert.equal(resolveAnswer("How many years of experience do you have with design systems?", number, profile).value, "2");
  assert.equal(resolveAnswer("How many years of Figma experience do you have?", number, profile).value, "3");
  assert.equal(resolveAnswer("How many years of experience do you have?", number, profile).value, "3");
});

test("user rules win over built-in patterns", () => {
  assert.equal(resolveAnswer("How many years of React experience?", number, profile).value, "1");
});

test("the bank wins over everything", () => {
  const bank = { "are you legally authorized to work in this country": "No" };
  assert.equal(resolveAnswer("Are you legally authorized to work in this country?", text, profile, bank).value, "No");
});

test("experience questions answer yes/no, not a year count", () => {
  assert.equal(resolveAnswer("Do you have experience with Figma?", text, profile).value, "Yes");
  assert.equal(resolveAnswer("Do you have experience with React?", text, profile).value, "No");
});

test("salary formats by control type", () => {
  assert.equal(resolveAnswer("What is your expected salary?", number, profile).value, "90000");
  assert.equal(resolveAnswer("What is your expected salary?", text, profile).value, "PHP 90000");
});

test("demographic questions are never guessed", () => {
  assert.equal(resolveAnswer("What is your gender?", text, profile), null);
  assert.equal(resolveAnswer("Do you have a disability?", text, profile), null);
});

test("unfilled placeholders and unknowns leave the field blank", () => {
  assert.equal(resolveAnswer("Are you willing to travel?", text, { ...profile, willingToTravel: "[Yes or No]" }), null);
  assert.equal(resolveAnswer("How many pet iguanas do you own?", text, profile), null);
});

test("empty cover blurb flags the textarea instead of inventing prose", () => {
  assert.equal(resolveAnswer("Why do you want this role?", { kind: "textarea" }, profile), null);
  const withBlurb = { ...profile, coverBlurb: "I like maps." };
  assert.equal(resolveAnswer("Why do you want this role?", { kind: "textarea" }, withBlurb).value, "I like maps.");
});

test("pickOption matches real option wording", () => {
  assert.equal(pickOption("Yes", ["Yes", "No"]), "Yes");
  assert.equal(pickOption("No", ["I do not require sponsorship", "No"]), "No");
  assert.equal(pickOption("Yes", ["Y", "N"]), "Y");
  assert.equal(pickOption("Bachelor's Degree", ["High School", "Bachelor's Degree", "Master's Degree"]), "Bachelor's Degree");
  assert.equal(pickOption("Maybe", ["Yes", "No"]), null);
});

test("normalize strips trailing punctuation and collapses space", () => {
  assert.equal(normalize("  How   many years? "), "how many years");
});
