import { describe, it, expect } from "vitest";
import { records, benchmarkIds } from "../lib/record-book";
describe("record book",()=>{
  it("has unique IDs, cited evidence and predecessor details",()=>{
    expect(new Set(records.map(r=>r.id)).size).toBe(records.length);
    for(const r of records){
      expect(r.source.startsWith("https://")).toBe(true);
      expect(r.date).toBeTruthy();
      if(r.status==="Surpassed Sachin") expect(r.previous).toBeTruthy();
    }
  });
  it("keeps benchmarks distinct from surpassed records",()=>{
    for(const id of benchmarkIds){const r=records.find(r=>r.id===id);expect(r?.player).toBe("Sachin");expect(r?.status).not.toBe("Surpassed Sachin");}
    expect(records.some(r=>r.format==="T20I")).toBe(true);
    expect(records.some(r=>r.format==="IPL")).toBe(true);
  });
  it("distinguishes Test record breaks from personal comparisons",()=>{
    expect(records.filter(r=>r.format==="Test" && r.status==="Surpassed Sachin").length).toBeGreaterThanOrEqual(4);
    expect(records.find(r=>r.id==="virat-test-6000")?.status).toBe("Ahead of Sachin");
  });
});
