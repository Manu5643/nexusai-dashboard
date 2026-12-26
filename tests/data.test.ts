import { describe,it,expect } from "vitest";
import { filterRows,rows,money } from "@/lib/data";
describe("campaign data",()=>{it("filters by status and query",()=>{expect(filterRows("social","Paused","name").map(r=>r.name)).toEqual(["Brand awareness","Summer preview"])});it("sorts revenue descending",()=>{const r=filterRows("","All","revenue");expect(r[0].revenue).toBeGreaterThan(r[1].revenue);expect(r).toHaveLength(rows.length)});it("handles no matches",()=>expect(filterRows("missing","All","name")).toHaveLength(0));it("formats currency",()=>expect(money(1000)).toBe("$1,000"))});
