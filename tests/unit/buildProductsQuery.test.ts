import { describe, expect, it } from "vitest";
import { buildProductsQuery } from "@/features/products/utils/buildProductsQuery";

describe("buildProductsQuery", () => {
  it("builds default pagination parameters", () => {
    const result = buildProductsQuery({
      search: "",
      category: "",
      sortBy: "title",
      order: "asc",
      page: 1,
      limit: 10,
    });

    expect(result).toEqual({
      search: undefined,
      category: undefined,
      sortBy: "title",
      order: "asc",
      limit: 10,
      skip: 0,
    });
  });

  it("trims search input", () => {
    const result = buildProductsQuery({
      search: "  phone  ",
      category: "",
      sortBy: "title",
      order: "asc",
      page: 1,
      limit: 10,
    });

    expect(result.search).toBe("phone");
  });

  it("includes category and search together", () => {
    const result = buildProductsQuery({
      search: "phone",
      category: "smartphones",
      sortBy: "price",
      order: "desc",
      page: 2,
      limit: 10,
    });

    expect(result.search).toBe("phone");
    expect(result.category).toBe("smartphones");
  });

  it("calculates skip from page and limit", () => {
    const result = buildProductsQuery({
      search: "",
      category: "",
      sortBy: "title",
      order: "asc",
      page: 3,
      limit: 20,
    });

    expect(result.skip).toBe(40);
  });
});
