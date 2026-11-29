import { INestApplication } from "@nestjs/common";
import { createApp } from "../create-app";

describe("HTTP request pipeline", () => {
  let app: INestApplication;
  let baseUrl: string;

  beforeAll(async () => {
    app = await createApp();
    await app.listen(0, "127.0.0.1");
    baseUrl = await app.getUrl();
  });

  afterAll(async () => {
    await app?.close();
  });

  function post(path: string, body: string, contentType = "application/json") {
    return fetch(`${baseUrl}/${path}`, {
      method: "POST",
      headers: { "Content-Type": contentType },
      body,
    });
  }

  it("assigns unique request IDs and returns timing without changing the catalog response", async () => {
    const first = await fetch(`${baseUrl}/products`);
    const second = await fetch(`${baseUrl}/products`);

    expect(first.status).toBe(200);
    expect(first.headers.get("X-Request-Id")).toMatch(/^[\da-f-]{36}$/);
    expect(second.headers.get("X-Request-Id")).not.toBe(first.headers.get("X-Request-Id"));
    expect(first.headers.get("Server-Timing")).toMatch(/^nest;dur=\d+\.\d{2}$/);
    expect(await first.json()).toEqual({ products: expect.any(Array) });
    await second.text();
  });

  it.each([
    ["orders", "{}", "text/plain", 415, "Send the request body as application/json."],
    ["orders", "{", "application/json", 400, expect.any(String)],
    ["orders", '{"customerName":"Student","items":[null]}', "application/json", 400, "Each item must include a productId."],
    ["products", '{"id":42}', "application/json", 400, "All product fields are required and priceCents must be a positive integer."],
    ["orders", '{"customerName":"Student","productId":"missing","quantity":1}', "application/json", 404, "Product missing not found."],
  ] as const)("returns a correlated error for %s with %s", async (path, body, contentType, status, message) => {
    const response = await post(path, body, contentType);
    const requestId = response.headers.get("X-Request-Id");

    expect(requestId).toBeTruthy();
    expect(response.status).toBe(status);
    expect(await response.json()).toMatchObject({ statusCode: status, message, requestId });
  });

  it("accepts product creation and both order formats", async () => {
    const product = { id: "lamp", name: "Lamp", category: "Home", image: "/assets/lamp.png", priceCents: 2000 };
    const created = await post("products", JSON.stringify(product), "application/json; charset=utf-8");
    expect(created.status).toBe(201);
    expect(await created.json()).toEqual({ product });

    const single = await post("orders", JSON.stringify({ customerName: "Student", productId: "lamp", quantity: 1 }));
    expect(single.status).toBe(201);
    expect(await single.json()).toMatchObject({ order: { productId: "lamp", subtotalCents: 2000 } });

    const items = [{ productId: "lamp", quantity: 2 }, { productId: "day-bottle", quantity: 1 }];
    const multiple = await post("orders", JSON.stringify({ customerName: "Student", items }));
    expect(multiple.status).toBe(201);
    expect(await multiple.json()).toMatchObject({ order: { items, subtotalCents: 7800 } });
  });
});
