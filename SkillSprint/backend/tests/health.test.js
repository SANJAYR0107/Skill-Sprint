import request from "supertest";
import app from "../src/app.js";

describe("health", () => {
  it("returns ok", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("SkillSprint backend running");
  });
});
