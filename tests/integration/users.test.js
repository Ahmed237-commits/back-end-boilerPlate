const request = require("supertest");
const app = require("../../app");

describe("API", () => {
  it("should respond to users endpoint", async () => {
    const res = await request(app).get("/api/v1/users");

    expect(res.statusCode).not.toBe(404);
  });
});