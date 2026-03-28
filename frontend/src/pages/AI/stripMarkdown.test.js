import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
import '@testing-library/jest-dom';
const stripMarkdown = (text) => text
  .replace(/\*\*(.*?)\*\*/g, "$1")
  .replace(/\*(.*?)\*/g, "$1")
  .replace(/#{1,6} /g, "")
  .replace(/^[\*\-] /gm, "")
  .replace(/^\d+\. /gm, "")
  .trim();

describe("stripMarkdown", () => {
  it("removes bold asterisks", () => {
    expect(stripMarkdown("**Z Energy** is great")).toBe("Z Energy is great");
  });
  it("removes italic asterisks", () => {
    expect(stripMarkdown("*Z Energy* is great")).toBe("Z Energy is great");
  });
  it("removes markdown headers", () => {
    expect(stripMarkdown("## About Z Energy")).toBe("About Z Energy");
  });
  it("removes bullet points", () => {
    expect(stripMarkdown("* Fuel\n* Food")).toBe("Fuel\nFood");
  });
  it("removes numbered lists", () => {
    expect(stripMarkdown("1. Fuel\n2. Food")).toBe("Fuel\nFood");
  });
  it("returns plain text unchanged", () => {
    expect(stripMarkdown("Kia ora! How can I help?")).toBe("Kia ora! How can I help?");
  });
  it("handles empty string", () => {
    expect(stripMarkdown("")).toBe("");
  });
  it("handles mixed markdown", () => {
    expect(stripMarkdown("**Z Energy** is a *leading* NZ company.\n1. Petrol\n2. Diesel"))
      .toBe("Z Energy is a leading NZ company.\nPetrol\nDiesel");
  });
});
