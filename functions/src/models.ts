export function resolveModels(parameters: Record<string, unknown> = {}) {
  const model = (key: string) => getRemoteConfigValue(parameters[key]).trim();
  return {
    text: model("gemini_model_name") || "gemini-helium",
    voice: model("voice_meal_model_name") || "gemini-helium",
    image: model("image_meal_model_name") || "gemini-4-neon",
    correlation: model("correlation_analysis_model_name") || "gemini-helium",
  };
}

export function getRemoteConfigValue(parameter: unknown) {
  if (!parameter || typeof parameter !== "object") return "";
  const value = (parameter as { defaultValue?: { value?: unknown } }).defaultValue?.value;
  return typeof value === "string" ? value : "";
}
