import { describe, expect, it } from "vitest";

import { copy, stackCategoryIds, stackTools } from "@/lib/content";
import { stackIcons } from "@/lib/stack-icons";

describe("stack tecnológico", () => {
  it("cada herramienta tiene nombre, categoría válida y logo existente o null", () => {
    const names = new Set<string>();
    for (const tool of stackTools) {
      expect(tool.name.trim()).not.toBe("");
      expect(stackCategoryIds).toContain(tool.category);
      if (tool.icon !== null) expect(stackIcons[tool.icon]).toBeDefined();
      expect(names.has(tool.name)).toBe(false);
      names.add(tool.name);
    }
    for (const id of stackCategoryIds) {
      expect(stackTools.some((tool) => tool.category === id)).toBe(true);
    }
  });

  it("es y en tienen las mismas claves y todas las categorías", () => {
    expect(Object.keys(copy.es.stack).sort()).toEqual(Object.keys(copy.en.stack).sort());
    expect(Object.keys(copy.es.stack.categories).sort()).toEqual([...stackCategoryIds].sort());
    expect(Object.keys(copy.en.stack.categories).sort()).toEqual([...stackCategoryIds].sort());
  });
});
