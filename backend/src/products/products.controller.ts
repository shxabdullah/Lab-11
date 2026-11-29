import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import { ProductBodyPipe } from "../request-pipeline/body-validation.pipe";
import { JsonBodyGuard } from "../request-pipeline/request-pipeline";
import { CreateProduct, Product } from "./product";
import { ProductsService } from "./products.service";

@Controller("products")
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll(): { products: Product[] } {
    return { products: this.productsService.findAll() };
  }

  @Post()
  @UseGuards(JsonBodyGuard)
  create(@Body(ProductBodyPipe) input: CreateProduct): { product: Product } {
    return { product: this.productsService.create(input) };
  }
}
