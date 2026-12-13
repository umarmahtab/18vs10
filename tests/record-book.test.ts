import { describe, it, expect } from "vitest";
import { records } from "../lib/record-book";
describe("record book",()=>{
  it("has unique IDs, cited evidence and predecessor details",()=>{
    expect(new Set(records.map(r=>r.id)).size).toBe(records.length);
    for(const r of records){
      expect(r.source.startsWith("https://")).toBe(true);
      expect(r.date).toBeTruthy();
      if(r.status==="Surpassed Sachin") expect(r.previous).toBeTruthy();
    }
  });
});
