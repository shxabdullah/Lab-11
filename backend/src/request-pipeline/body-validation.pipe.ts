import { BadRequestException, PipeTransform } from "@nestjs/common";
import { CreateOrder } from "../orders/order";
import { CreateProduct } from "../products/product";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export class ProductBodyPipe implements PipeTransform {
  transform(value: unknown): CreateProduct {
    if (
      !isObject(value) ||
      typeof value.id !== "string" ||
      typeof value.name !== "string" ||
      typeof value.category !== "string" ||
      typeof value.image !== "string" ||
      typeof value.priceCents !== "number"
    ) {
      throw new BadRequestException("All product fields are required and priceCents must be a positive integer.");
    }
    return {
      id: value.id,
      name: value.name,
      category: value.category,
      image: value.image,
      priceCents: value.priceCents,
    };
  }
}

const optionalOrderFields = ["email", "address", "city", "country", "postalCode"] as const;

export class OrderBodyPipe implements PipeTransform {
  transform(value: unknown): CreateOrder {
    if (!isObject(value) || typeof value.customerName !== "string") {
      throw new BadRequestException("customerName is required.");
    }

    const input: CreateOrder = { customerName: value.customerName };
    for (const field of optionalOrderFields) {
      const entry = value[field];
      if (entry == null) continue;
      if (typeof entry !== "string") {
        throw new BadRequestException(`${field} must be a string.`);
      }
      input[field] = entry;
    }

    if (value.items != null && !Array.isArray(value.items)) {
      throw new BadRequestException("items must be an array.");
    }
    if (value.items?.length) {
      input.items = value.items.map((item: unknown) => {
        if (!isObject(item) || typeof item.productId !== "string" || !item.productId.trim()) {
          throw new BadRequestException("Each item must include a productId.");
        }
        if (typeof item.quantity !== "number") {
          throw new BadRequestException("Each quantity must be a positive integer.");
        }
        return { productId: item.productId, quantity: item.quantity };
      });
      return input;
    }

    if (value.productId != null && typeof value.productId !== "string") {
      throw new BadRequestException("productId must be a string.");
    }
    if (value.quantity != null && typeof value.quantity !== "number") {
      throw new BadRequestException("Each quantity must be a positive integer.");
    }
    input.productId = value.productId ?? undefined;
    input.quantity = value.quantity ?? undefined;
    return input;
  }
}
