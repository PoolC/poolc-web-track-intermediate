import request from "supertest";
import app from "../src/app.js";

// ===========================================
// Chapter 5: Todo API Tests
// ===========================================

describe("Todo API", () => {
  let accessToken: string;

  // Setup: Register and login before each test
  beforeEach(async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        email: "test@example.com",
        password: "password123",
        name: "Test User",
      });
    accessToken = res.body.data.accessToken;
  });

  // ===========================================
  // REFERENCE TESTS - Study these patterns
  // ===========================================

  describe("POST /api/todos", () => {
    it("should create a new todo", async () => {
      const res = await request(app)
        .post("/api/todos")
        .set("Authorization", `Bearer ${accessToken}`)
        .send({
          title: "Test Todo",
          description: "Test Description",
        });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe("Test Todo");
      expect(res.body.data.status).toBe("PENDING");
    });

    it("should return 401 without authentication", async () => {
      const res = await request(app)
        .post("/api/todos")
        .send({
          title: "Test Todo",
        });

      expect(res.status).toBe(401);
    });
  });

  describe("GET /api/todos", () => {
    beforeEach(async () => {
      // Create some todos for testing
      await request(app)
        .post("/api/todos")
        .set("Authorization", `Bearer ${accessToken}`)
        .send({ title: "Todo 1" });

      await request(app)
        .post("/api/todos")
        .set("Authorization", `Bearer ${accessToken}`)
        .send({ title: "Todo 2" });
    });

    it("should return all todos for the user", async () => {
      const res = await request(app)
        .get("/api/todos")
        .set("Authorization", `Bearer ${accessToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveLength(2);
      expect(res.body.pagination).toBeDefined();
    });

    it("should return empty array without authentication", async () => {
      const res = await request(app).get("/api/todos");

      expect(res.status).toBe(200);
      expect(res.body.data).toHaveLength(0);
    });
  });

  // ===========================================
  // TODO: Write these tests yourself
  // ===========================================

  describe("GET /api/todos/:id", () => {
    let todoId: number;

    beforeEach(async () => {
      const res = await request(app)
        .post("/api/todos")
        .set("Authorization", `Bearer ${accessToken}`)
        .send({ title: "Test Todo" });
      todoId = res.body.data.id;
    });

    /**
     * TODO: Write a test that verifies getting a single todo works
     *
     * Test: "should return a single todo"
     * 1. Make GET request to `/api/todos/${todoId}` with auth header
     * 2. Expect status 200
     * 3. Expect res.body.data.id to equal todoId
     */
    it.todo("should return a single todo");

    /**
     * TODO: Write a test for 404 when todo doesn't exist
     *
     * Test: "should return 404 for non-existent todo"
     * 1. Make GET request to `/api/todos/99999` with auth header
     * 2. Expect status 404
     */
    it.todo("should return 404 for non-existent todo");
  });

  describe("PATCH /api/todos/:id", () => {
    let todoId: number;

    beforeEach(async () => {
      const res = await request(app)
        .post("/api/todos")
        .set("Authorization", `Bearer ${accessToken}`)
        .send({ title: "Test Todo" });
      todoId = res.body.data.id;
    });

    /**
     * TODO: Write a test that verifies updating a todo works
     *
     * Test: "should update a todo"
     * 1. Make PATCH request to `/api/todos/${todoId}` with auth header
     * 2. Send body: { title: "Updated Todo", status: "COMPLETED" }
     * 3. Expect status 200
     * 4. Expect res.body.data.title to be "Updated Todo"
     * 5. Expect res.body.data.status to be "COMPLETED"
     */
    it.todo("should update a todo");
  });

  describe("DELETE /api/todos/:id", () => {
    let todoId: number;

    beforeEach(async () => {
      const res = await request(app)
        .post("/api/todos")
        .set("Authorization", `Bearer ${accessToken}`)
        .send({ title: "Test Todo" });
      todoId = res.body.data.id;
    });

    /**
     * TODO: Write a test that verifies deleting a todo works
     *
     * Test: "should delete a todo"
     * 1. Make DELETE request to `/api/todos/${todoId}` with auth header
     * 2. Expect status 200
     * 3. Make GET request to the same todo to verify it's deleted
     * 4. Expect status 404
     */
    it.todo("should delete a todo");
  });

  describe("GET /api/todos/stats", () => {
    beforeEach(async () => {
      // Create todos with different statuses
      await request(app)
        .post("/api/todos")
        .set("Authorization", `Bearer ${accessToken}`)
        .send({ title: "Pending Todo 1" });

      await request(app)
        .post("/api/todos")
        .set("Authorization", `Bearer ${accessToken}`)
        .send({ title: "Pending Todo 2" });
    });

    /**
     * TODO: Write a test that verifies todo statistics works
     *
     * Test: "should return todo statistics"
     * 1. Make GET request to `/api/todos/stats` with auth header
     * 2. Expect status 200
     * 3. Expect res.body.data to have properties: total, pending, inProgress, completed
     */
    it.todo("should return todo statistics");

    /**
     * TODO: Write a test that verifies stats requires authentication
     *
     * Test: "should return 401 without authentication"
     * 1. Make GET request to `/api/todos/stats` without auth header
     * 2. Expect status 401
     */
    it.todo("should return 401 without authentication");
  });
});
