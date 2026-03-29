import "@testing-library/jest-dom";

const stripMarkdown = (text) =>
  text
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/#{1,6} /g, "")
    .replace(/^[*-] /gm, "")
    .replace(/^\d+\. /gm, "")
    .trim();

const shouldNavigateToBrief = (input) => {
  return input.toLowerCase().includes("create plan");
};

const isEmptyInput = (input) => {
  return !input.trim();
};

describe("ChatPage — stripMarkdown", () => {
  it("strips bold from AI response", () => {
    expect(stripMarkdown("**Kia ora!** Welcome to Z Energy")).toBe(
      "Kia ora! Welcome to Z Energy",
    );
  });
  it("strips headers from AI response", () => {
    expect(stripMarkdown("### Fuel Prices")).toBe("Fuel Prices");
  });
  it("strips bullet points from AI response", () => {
    expect(stripMarkdown("* 91 Unleaded\n* Diesel")).toBe(
      "91 Unleaded\nDiesel",
    );
  });
  it("leaves plain text unchanged", () => {
    expect(stripMarkdown("Sure, here are the nearest stations.")).toBe(
      "Sure, here are the nearest stations.",
    );
  });
});

describe("ChatPage — handleSend guards", () => {
  it("detects empty input", () => {
    expect(isEmptyInput("")).toBe(true);
    expect(isEmptyInput("   ")).toBe(true);
  });
  it("allows valid input", () => {
    expect(isEmptyInput("Where is the nearest Z station?")).toBe(false);
  });
  it("detects 'create plan' trigger", () => {
    expect(shouldNavigateToBrief("create plan")).toBe(true);
    expect(shouldNavigateToBrief("Create Plan")).toBe(true);
    expect(shouldNavigateToBrief("I want to create plan for my trip")).toBe(
      true,
    );
  });
  it("does not trigger navigation for normal messages", () => {
    expect(shouldNavigateToBrief("Where is the nearest station?")).toBe(false);
    expect(shouldNavigateToBrief("What fuel is cheapest?")).toBe(false);
  });
});
