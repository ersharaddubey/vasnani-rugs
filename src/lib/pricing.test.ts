import { describe, expect, it } from "vitest";
import { orderTotals } from "./pricing";

describe("orderTotals", () => {
  it("applies shipping bands and discount", () => {
    expect(orderTotals([{ price: "9000" }]).total).toBe(9500);
    expect(orderTotals([{ price: 10000, quantity: 2 }], 10).total).toBe(18300);
    expect(orderTotals([{ price: 25000 }]).shipping).toBe(0);
    expect(orderTotals([]).total).toBe(0);
  });
});
