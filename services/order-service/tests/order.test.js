import { test, describe, it, before, after } from "node:test";
import assert from "node:assert";
import mongoose from "mongoose";

// Set test port and env before importing index.js
process.env.PORT = "3005";
process.env.NODE_ENV = "development";

// Import the app to spin up the server
await import("../index.js");

// Import the user services to mock it
const { UserServices } = await import("../services/user.services.js");

const BASE_URL = "http://localhost:3005/api/v1/orders";

describe("Order Service Integration Tests", () => {
  before(() => {
    // Mock the UserServices findByUserId method to bypass calling actual user service
    UserServices.instance.findByUserId = async (userId) => {
      if (userId === "60d21b4667d0d8992e610c85") {
        return {
          _id: "60d21b4667d0d8992e610c85",
          name: "Alice Smith",
          email: "alice@example.com",
        };
      }
      return null;
    };
  });

  after(async () => {
    console.log("Cleaning up connections...");
    await mongoose.disconnect();
    // Exit process since Express app.listen does not export server instance to close
    setTimeout(() => {
      process.exit(0);
    }, 500);
  });

  it("should fetch all orders", async () => {
    const res = await fetch(BASE_URL);
    assert.strictEqual(res.status, 200);
    const body = await res.json();
    assert.strictEqual(body.success, true);
    assert.strictEqual(body.message, "Orders fetched successfully");
    assert.ok(Array.isArray(body.data));
    assert.ok(body.data.length >= 2);
  });

  it("should fetch order by ID", async () => {
    const res = await fetch(`${BASE_URL}/1`);
    assert.strictEqual(res.status, 200);
    const body = await res.json();
    assert.strictEqual(body.success, true);
    assert.strictEqual(body.data._id, 1);
    assert.strictEqual(body.data.userId, "60d21b4667d0d8992e610c85");
  });

  it("should return null data for non-existent order ID", async () => {
    const res = await fetch(`${BASE_URL}/999`);
    assert.strictEqual(res.status, 200);
    const body = await res.json();
    assert.strictEqual(body.success, true);
    assert.strictEqual(body.data, null);
  });

  it("should fetch orders by user ID", async () => {
    const res = await fetch(`${BASE_URL}/user/60d21b4667d0d8992e610c85`);
    assert.strictEqual(res.status, 200);
    const body = await res.json();
    assert.strictEqual(body.success, true);
    assert.ok(Array.isArray(body.data));
    assert.ok(body.data.length > 0);
    assert.strictEqual(body.data[0]._id, 1);
  });

  it("should fail to create a new order if user does not exist", async () => {
    const newOrder = {
      _id: 3,
      userId: "nonexistent_user",
      items: [
        { productId: "3", quantity: 2, price: 199.99 }
      ],
      totalAmount: 399.98
    };

    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newOrder)
    });

    assert.strictEqual(res.status, 404);
    const body = await res.json();
    assert.strictEqual(body.success, false);
    assert.strictEqual(body.message, "User not found");
  });

  it("should create and then delete a new order", async () => {
    const newOrder = {
      _id: 3,
      userId: "60d21b4667d0d8992e610c85",
      items: [
        { productId: "3", quantity: 2, price: 199.99 }
      ],
      totalAmount: 399.98,
      status: "pending"
    };

    // Create Order
    const createRes = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newOrder)
    });

    assert.strictEqual(createRes.status, 200);
    const createBody = await createRes.json();
    assert.strictEqual(createBody.success, true);
    assert.strictEqual(createBody.data._id, 3);
    assert.strictEqual(createBody.data.totalAmount, 399.98);

    // Verify Order exists
    const fetchRes = await fetch(`${BASE_URL}/3`);
    const fetchBody = await fetchRes.json();
    assert.strictEqual(fetchBody.data._id, 3);

    // Delete Order
    const deleteRes = await fetch(`${BASE_URL}/3`, {
      method: "DELETE"
    });
    assert.strictEqual(deleteRes.status, 200);
    const deleteBody = await deleteRes.json();
    assert.strictEqual(deleteBody.success, true);
    assert.strictEqual(deleteBody.message, "Order deleted successfully");

    // Verify Order is deleted
    const fetchDeletedRes = await fetch(`${BASE_URL}/3`);
    const fetchDeletedBody = await fetchDeletedRes.json();
    assert.strictEqual(fetchDeletedBody.data, null);
  });
});
