import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import { OrderBodyPipe } from "../request-pipeline/body-validation.pipe";
import { JsonBodyGuard } from "../request-pipeline/request-pipeline";
import { CreateOrder, Order } from "./order";
import { OrdersService } from "./orders.service";

@Controller("orders")
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findAll(): { orders: Order[] } {
    return { orders: this.ordersService.findAll() };
  }

  @Post()
  @UseGuards(JsonBodyGuard)
  create(@Body(OrderBodyPipe) input: CreateOrder): { order: Order } {
    return { order: this.ordersService.create(input) };
  }
}
