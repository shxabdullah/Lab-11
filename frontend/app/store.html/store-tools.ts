import { request, type Cart, type Product } from "./store-data";

type ToolInput = { productId: string; quantity?: number };
type StoreTool = {
  name: string;
  title: string;
  description: string;
  inputSchema: object;
  annotations: { readOnlyHint: boolean; untrustedContentHint: boolean };
  execute: (input: ToolInput) => Promise<unknown>;
};
type ModelContext = {
  registerTool: (tool: StoreTool) => void | Promise<void>;
  unregisterTool?: (name: string) => void;
};

export function registerStoreTools(products: Product[], actions: {
  read: () => Cart;
  change: (id: string, quantity: number, increment?: boolean) => Cart;
  checkout: () => { status: string; itemCount: number };
}) {
  const context = (document as Document & { modelContext?: ModelContext }).modelContext;
  if (!context?.registerTool) return;
  const tools: StoreTool[] = [
    {
      name: "list_products",
      title: "List products",
      description: "List the products available in the North & Pine storefront.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      annotations: { readOnlyHint: true, untrustedContentHint: false },
      execute: async () => (await request<{ products: Product[] }>("/api/backend/products")).products,
    },
    {
      name: "get_cart",
      title: "Read shopping cart",
      description: "Read the browser's current shopping cart and totals.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      annotations: { readOnlyHint: true, untrustedContentHint: false },
      execute: async () => actions.read(),
    },
    {
      name: "add_product_to_cart",
      title: "Add product to cart",
      description: "Add a listed product to the browser's shopping cart.",
      inputSchema: {
        type: "object",
        properties: {
          productId: { type: "string", enum: products.map(({ id }) => id) },
          quantity: { type: "integer", minimum: 1, maximum: 20 },
        },
        required: ["productId"],
        additionalProperties: false,
      },
      annotations: { readOnlyHint: false, untrustedContentHint: false },
      execute: async (input) => actions.change(input.productId, input.quantity ?? 1, true),
    },
    {
      name: "update_cart_item",
      title: "Update cart item",
      description: "Set a product quantity in the browser's shopping cart. Use zero to remove it.",
      inputSchema: {
        type: "object",
        properties: {
          productId: { type: "string", enum: products.map(({ id }) => id) },
          quantity: { type: "integer", minimum: 0, maximum: 20 },
        },
        required: ["productId", "quantity"],
        additionalProperties: false,
      },
      annotations: { readOnlyHint: false, untrustedContentHint: false },
      execute: async (input) => actions.change(input.productId, input.quantity ?? -1),
    },
    {
      name: "start_checkout",
      title: "Start checkout",
      description: "Open checkout for the browser's shopping cart.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      annotations: { readOnlyHint: false, untrustedContentHint: false },
      execute: async () => actions.checkout(),
    },
  ];
  const registered = tools.map(async (tool) => {
    try {
      await context.registerTool(tool);
      return tool.name;
    } catch {
      return undefined;
    }
  });
  return () => {
    void Promise.all(registered).then((names) => {
      for (const name of names) {
        if (name) context.unregisterTool?.(name);
      }
    }).catch(() => {});
  };
}
