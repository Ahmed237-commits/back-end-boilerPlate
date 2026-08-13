const request = require("supertest");
const app = require("../../app");

const user = {
  name: "Test User",
  email: `test${Date.now()}@example.com`,
  password: "Password123",
};

describe("Auth API", () => {
  it("should register a new user", async () => {
    const res = await request(app)
      .post("/api/v1/auth/register")
      .send(user);

    expect([200, 201]).toContain(res.statusCode);
  },
  15000
);
});
describe("Auth API Login", () => {    
it("should login user", async () => {
      const res = await request(app)
        .post("/api/v1/auth/login")
        .send({
          email: user.email,
          password: user.password,
        });

expect(res.body).toHaveProperty("tokens");
expect(res.body).toHaveProperty("user");
expect(res.body.tokens).toHaveProperty("access");
expect(res.body.tokens).toHaveProperty("refresh");

})
});