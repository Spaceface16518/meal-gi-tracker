import { expect, it } from "vitest";
import { resolveModels } from "../src/models.js";

it("defaults to Neon for photos and Helium for the remaining tasks", () => {
  expect(resolveModels()).toEqual({
    image: "gemini-4-neon",
    voice: "gemini-helium",
    text: "gemini-helium",
    correlation: "gemini-helium",
  });
});

it("uses independent overrides and ignores empty or malformed values", () => {
  expect(
    resolveModels({
      gemini_model_name: { defaultValue: { value: "legacy-text" } },
      voice_meal_model_name: { defaultValue: { value: 3 } },
      image_meal_model_name: { defaultValue: { value: "  " } },
      correlation_analysis_model_name: { defaultValue: { value: " custom " } },
    }),
  ).toEqual({
    image: "gemini-4-neon",
    voice: "gemini-helium",
    text: "legacy-text",
    correlation: "custom",
  });
});
