const request = require("supertest");
const app = require("./app");
const database = require("./database");

// Clear database before each test
beforeEach(() => {
  database.clear();
});

describe("Health Goals API", () => {
  
  // ==================== CREATE TESTS ====================
  
  describe("POST /health-goals", () => {
    it("should create a new health goal with all fields", async () => {
      const newGoal = {
        title: "Walk 10,000 steps daily",
        description: "Improve daily physical activity",
        category: "fitness",
        targetValue: 10000,
        unit: "steps",
        startDate: "2026-01-27T00:00:00Z",
        priority: "high",
        status: "active"
      };

      const res = await request(app)
        .post("/health-goals")
        .send(newGoal)
        .expect(201);

      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe("Health goal created successfully");
      expect(res.body.data.id).toBeDefined();
      expect(res.body.data.title).toBe(newGoal.title);
      expect(res.body.data.category).toBe(newGoal.category);
    });

    it("should create a goal with only required fields", async () => {
      const newGoal = {
        title: "Meditate",
        category: "mental-health",
        startDate: "2026-01-27T00:00:00Z"
      };

      const res = await request(app)
        .post("/health-goals")
        .send(newGoal)
        .expect(201);

      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe("Meditate");
      expect(res.body.data.description).toBe("");
      expect(res.body.data.priority).toBe("medium"); // default
      expect(res.body.data.status).toBe("active"); // default
    });

    it("should return validation error for missing title", async () => {
      const res = await request(app)
        .post("/health-goals")
        .send({
          category: "fitness",
          startDate: "2026-01-27T00:00:00Z"
        })
        .expect(400);

      expect(res.body.success).toBe(false);
      expect(res.body.errors).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            field: "title",
            message: expect.any(String)
          })
        ])
      );
    });

    it("should return validation error for title too short", async () => {
      const res = await request(app)
        .post("/health-goals")
        .send({
          title: "ab",
          category: "fitness",
          startDate: "2026-01-27T00:00:00Z"
        })
        .expect(400);

      expect(res.body.success).toBe(false);
      expect(res.body.errors[0].message).toContain("at least 3 characters");
    });

    it("should return validation error for invalid category", async () => {
      const res = await request(app)
        .post("/health-goals")
        .send({
          title: "Test Goal",
          category: "invalid-category",
          startDate: "2026-01-27T00:00:00Z"
        })
        .expect(400);

      expect(res.body.success).toBe(false);
      expect(res.body.errors[0].message).toContain("must be one of");
    });

    it("should return validation error for invalid priority", async () => {
      const res = await request(app)
        .post("/health-goals")
        .send({
          title: "Test Goal",
          category: "fitness",
          startDate: "2026-01-27T00:00:00Z",
          priority: "urgent"
        })
        .expect(400);

      expect(res.body.success).toBe(false);
    });

    it("should return validation error when endDate is before startDate", async () => {
      const res = await request(app)
        .post("/health-goals")
        .send({
          title: "Test Goal",
          category: "fitness",
          startDate: "2026-12-31T00:00:00Z",
          endDate: "2026-01-01T00:00:00Z"
        })
        .expect(400);

      expect(res.body.success).toBe(false);
      expect(res.body.errors[0].message).toContain("after start date");
    });
  });

  // ==================== RETRIEVE TESTS ====================

  describe("GET /health-goals", () => {
    it("should return empty array when no goals exist", async () => {
      const res = await request(app)
        .get("/health-goals")
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data).toEqual([]);
      expect(res.body.pagination.total).toBe(0);
    });

    it("should return all goals with pagination", async () => {
      // Create 15 goals
      for (let i = 1; i <= 15; i++) {
        await request(app)
          .post("/health-goals")
          .send({
            title: `Goal ${i}`,
            category: "fitness",
            startDate: "2026-01-27T00:00:00Z"
          });
      }

      const res = await request(app)
        .get("/health-goals?page=1&limit=10")
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveLength(10);
      expect(res.body.pagination.total).toBe(15);
      expect(res.body.pagination.pages).toBe(2);
      expect(res.body.pagination.page).toBe(1);
    });

    it("should return second page with correct offset", async () => {
      for (let i = 1; i <= 15; i++) {
        await request(app)
          .post("/health-goals")
          .send({
            title: `Goal ${i}`,
            category: "fitness",
            startDate: "2026-01-27T00:00:00Z"
          });
      }

      const res = await request(app)
        .get("/health-goals?page=2&limit=10")
        .expect(200);

      expect(res.body.data).toHaveLength(5);
      expect(res.body.pagination.page).toBe(2);
    });

    it("should filter goals by category", async () => {
      await request(app).post("/health-goals").send({
        title: "Walk",
        category: "fitness",
        startDate: "2026-01-27T00:00:00Z"
      });

      await request(app).post("/health-goals").send({
        title: "Eat healthy",
        category: "nutrition",
        startDate: "2026-01-27T00:00:00Z"
      });

      const res = await request(app)
        .get("/health-goals?category=fitness")
        .expect(200);

      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].category).toBe("fitness");
      expect(res.body.pagination.total).toBe(1);
    });

    it("should filter goals by status", async () => {
      await request(app).post("/health-goals").send({
        title: "Active Goal",
        category: "fitness",
        startDate: "2026-01-27T00:00:00Z",
        status: "active"
      });

      await request(app).post("/health-goals").send({
        title: "Completed Goal",
        category: "fitness",
        startDate: "2026-01-27T00:00:00Z",
        status: "completed"
      });

      const res = await request(app)
        .get("/health-goals?status=active")
        .expect(200);

      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].status).toBe("active");
    });

    it("should return error for invalid page parameter", async () => {
      const res = await request(app)
        .get("/health-goals?page=invalid")
        .expect(400);

      expect(res.body.success).toBe(false);
      expect(res.body.error).toContain("positive number");
    });

    it("should return error for negative page", async () => {
      const res = await request(app)
        .get("/health-goals?page=-1")
        .expect(400);

      expect(res.body.success).toBe(false);
    });
  });

  describe("GET /health-goals/:id", () => {
    it("should return a specific goal by ID", async () => {
      const createRes = await request(app)
        .post("/health-goals")
        .send({
          title: "Test Goal",
          category: "fitness",
          startDate: "2026-01-27T00:00:00Z"
        });

      const goalId = createRes.body.data.id;

      const res = await request(app)
        .get(`/health-goals/${goalId}`)
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data.id).toBe(goalId);
      expect(res.body.data.title).toBe("Test Goal");
    });

    it("should return 404 for non-existent goal", async () => {
      const res = await request(app)
        .get("/health-goals/non-existent-id")
        .expect(404);

      expect(res.body.success).toBe(false);
      expect(res.body.error).toBe("Health goal not found");
    });
  });

  // ==================== UPDATE TESTS ====================

  describe("PUT /health-goals/:id", () => {
    it("should fully update a goal", async () => {
      const createRes = await request(app)
        .post("/health-goals")
        .send({
          title: "Original Title",
          category: "fitness",
          startDate: "2026-01-27T00:00:00Z"
        });

      const goalId = createRes.body.data.id;

      const res = await request(app)
        .put(`/health-goals/${goalId}`)
        .send({
          title: "Updated Title",
          category: "nutrition",
          startDate: "2026-02-01T00:00:00Z",
          priority: "high"
        })
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe("Updated Title");
      expect(res.body.data.category).toBe("nutrition");
      expect(res.body.data.priority).toBe("high");
    });

    it("should return error for non-existent goal", async () => {
      const res = await request(app)
        .put("/health-goals/non-existent-id")
        .send({
          title: "Updated",
          category: "fitness",
          startDate: "2026-01-27T00:00:00Z"
        })
        .expect(404);

      expect(res.body.success).toBe(false);
      expect(res.body.error).toBe("Health goal not found");
    });

    it("should return validation error for invalid data", async () => {
      const createRes = await request(app)
        .post("/health-goals")
        .send({
          title: "Test",
          category: "fitness",
          startDate: "2026-01-27T00:00:00Z"
        });

      const goalId = createRes.body.data.id;

      const res = await request(app)
        .put(`/health-goals/${goalId}`)
        .send({
          title: "ab", // Too short
          category: "fitness",
          startDate: "2026-01-27T00:00:00Z"
        })
        .expect(400);

      expect(res.body.success).toBe(false);
      expect(res.body.errors).toBeDefined();
    });
  });

  describe("PATCH /health-goals/:id", () => {
    it("should partially update a goal (single field)", async () => {
      const createRes = await request(app)
        .post("/health-goals")
        .send({
          title: "Test Goal",
          category: "fitness",
          startDate: "2026-01-27T00:00:00Z",
          status: "active"
        });

      const goalId = createRes.body.data.id;

      const res = await request(app)
        .patch(`/health-goals/${goalId}`)
        .send({ status: "completed" })
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data.status).toBe("completed");
      expect(res.body.data.title).toBe("Test Goal"); // Unchanged
    });

    it("should partially update multiple fields", async () => {
      const createRes = await request(app)
        .post("/health-goals")
        .send({
          title: "Test Goal",
          category: "fitness",
          startDate: "2026-01-27T00:00:00Z",
          priority: "low"
        });

      const goalId = createRes.body.data.id;

      const res = await request(app)
        .patch(`/health-goals/${goalId}`)
        .send({
          priority: "high",
          status: "paused"
        })
        .expect(200);

      expect(res.body.data.priority).toBe("high");
      expect(res.body.data.status).toBe("paused");
      expect(res.body.data.title).toBe("Test Goal");
    });

    it("should return error for non-existent goal", async () => {
      const res = await request(app)
        .patch("/health-goals/non-existent-id")
        .send({ status: "completed" })
        .expect(404);

      expect(res.body.success).toBe(false);
    });
  });

  // ==================== DELETE TESTS ====================

  describe("DELETE /health-goals/:id", () => {
    it("should delete a goal", async () => {
      const createRes = await request(app)
        .post("/health-goals")
        .send({
          title: "Goal to delete",
          category: "fitness",
          startDate: "2026-01-27T00:00:00Z"
        });

      const goalId = createRes.body.data.id;

      // Verify goal exists
      await request(app).get(`/health-goals/${goalId}`).expect(200);

      // Delete it
      await request(app).delete(`/health-goals/${goalId}`).expect(204);

      // Verify it's gone
      await request(app).get(`/health-goals/${goalId}`).expect(404);
    });

    it("should return error when deleting non-existent goal", async () => {
      const res = await request(app)
        .delete("/health-goals/non-existent-id")
        .expect(404);

      expect(res.body.success).toBe(false);
      expect(res.body.error).toBe("Health goal not found");
    });
  });

  // ==================== STATISTICS TESTS ====================

  describe("GET /health-goals/stats/summary", () => {
    it("should return statistics for empty database", async () => {
      const res = await request(app)
        .get("/health-goals/stats/summary")
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data.totalGoals).toBe(0);
      expect(res.body.data.byCategory).toEqual({});
      expect(res.body.data.byStatus).toEqual({});
    });

    it("should return correct statistics", async () => {
      // Create goals in different categories
      await request(app).post("/health-goals").send({
        title: "Goal 1",
        category: "fitness",
        startDate: "2026-01-27T00:00:00Z",
        status: "active"
      });

      await request(app).post("/health-goals").send({
        title: "Goal 2",
        category: "fitness",
        startDate: "2026-01-27T00:00:00Z",
        status: "completed"
      });

      await request(app).post("/health-goals").send({
        title: "Goal 3",
        category: "nutrition",
        startDate: "2026-01-27T00:00:00Z",
        status: "active"
      });

      const res = await request(app)
        .get("/health-goals/stats/summary")
        .expect(200);

      expect(res.body.data.totalGoals).toBe(3);
      expect(res.body.data.byCategory.fitness).toBe(2);
      expect(res.body.data.byCategory.nutrition).toBe(1);
      expect(res.body.data.byStatus.active).toBe(2);
      expect(res.body.data.byStatus.completed).toBe(1);
    });
  });

  // ==================== INTEGRATION TESTS ====================

  describe("Integration Tests", () => {
    it("should handle full CRUD lifecycle", async () => {
      // CREATE
      const createRes = await request(app)
        .post("/health-goals")
        .send({
          title: "Fitness Challenge",
          category: "fitness",
          startDate: "2026-01-27T00:00:00Z",
          targetValue: 50,
          unit: "workouts"
        })
        .expect(201);

      const goalId = createRes.body.data.id;
      expect(createRes.body.data.status).toBe("active");

      // READ
      const readRes = await request(app)
        .get(`/health-goals/${goalId}`)
        .expect(200);

      expect(readRes.body.data.title).toBe("Fitness Challenge");

      // UPDATE
      const updateRes = await request(app)
        .put(`/health-goals/${goalId}`)
        .send({
          title: "Updated Fitness Challenge",
          category: "fitness",
          startDate: "2026-01-27T00:00:00Z",
          status: "completed"
        })
        .expect(200);

      expect(updateRes.body.data.status).toBe("completed");

      // PATCH
      const patchRes = await request(app)
        .patch(`/health-goals/${goalId}`)
        .send({ priority: "high" })
        .expect(200);

      expect(patchRes.body.data.priority).toBe("high");

      // DELETE
      await request(app).delete(`/health-goals/${goalId}`).expect(204);

      // VERIFY DELETE
      await request(app).get(`/health-goals/${goalId}`).expect(404);
    });
  });
});
