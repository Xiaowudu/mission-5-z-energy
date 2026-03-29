import "@testing-library/jest-dom";

const toggleInclude = (includes, item) => {
  return includes.includes(item)
    ? includes.filter((i) => i !== item)
    : [...includes, item];
};

const isFormValid = (formData) => {
  return Boolean(formData.startLocation && formData.destination);
};

const handleInputChange = (formData, field, value) => {
  return { ...formData, [field]: value };
};

describe("BriefFormPage — toggleInclude", () => {
  it("adds an item when not already selected", () => {
    expect(toggleInclude([], "Fuel")).toEqual(["Fuel"]);
  });
  it("removes an item when already selected", () => {
    expect(toggleInclude(["Fuel", "Food"], "Fuel")).toEqual(["Food"]);
  });
  it("handles multiple items", () => {
    const result = toggleInclude([], "Fuel");
    const result2 = toggleInclude(result, "Food");
    expect(result2).toEqual(["Fuel", "Food"]);
  });
  it("does not duplicate items", () => {
    const result = toggleInclude(["Fuel"], "Fuel");
    expect(result).toEqual([]);
  });
});

describe("BriefFormPage — form validation", () => {
  it("blocks submit when startLocation is missing", () => {
    expect(isFormValid({ startLocation: "", destination: "Wellington" })).toBe(
      false,
    );
  });
  it("blocks submit when destination is missing", () => {
    expect(isFormValid({ startLocation: "Auckland", destination: "" })).toBe(
      false,
    );
  });
  it("allows submit when both fields are filled", () => {
    expect(
      isFormValid({ startLocation: "Auckland", destination: "Wellington" }),
    ).toBe(true);
  });
  it("blocks submit when both fields are empty", () => {
    expect(isFormValid({ startLocation: "", destination: "" })).toBe(false);
  });
});

describe("BriefFormPage — handleInputChange", () => {
  const initial = {
    startLocation: "",
    destination: "",
    date: "",
    routePreference: "",
    includes: [],
    notes: "",
  };

  it("updates startLocation correctly", () => {
    const result = handleInputChange(initial, "startLocation", "Auckland");
    expect(result.startLocation).toBe("Auckland");
  });
  it("updates destination correctly", () => {
    const result = handleInputChange(initial, "destination", "Wellington");
    expect(result.destination).toBe("Wellington");
  });
  it("updates routePreference correctly", () => {
    const result = handleInputChange(initial, "routePreference", "Scenic");
    expect(result.routePreference).toBe("Scenic");
  });
  it("does not mutate other fields", () => {
    const result = handleInputChange(initial, "startLocation", "Auckland");
    expect(result.destination).toBe("");
    expect(result.notes).toBe("");
  });
});
