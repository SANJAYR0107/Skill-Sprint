import request from "supertest";
import app from "../src/app.js";

describe("support routes", () => {
  it("returns system status", async () => {
    const res = await request(app).get("/api/support/status");
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("ok", true);
    expect(res.body).toHaveProperty("api");
    expect(res.body).toHaveProperty("db");
  });

  it("rejects submit without auth", async () => {
    const res = await request(app)
      .post("/api/support/submit")
      .send({ type: "contact", title: "Help", message: "Need support" });
    expect(res.statusCode).toBe(401);
    expect(res.body).toHaveProperty("message");
  });
});
