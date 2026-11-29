import { Module } from "@nestjs/common";
import { APP_FILTER, APP_INTERCEPTOR } from "@nestjs/core";
import { OrdersModule } from "./orders/orders.module";
import { ProductsModule } from "./products/products.module";
import { RequestExceptionFilter, RequestTimingInterceptor } from "./request-pipeline/request-pipeline";

@Module({
  imports: [ProductsModule, OrdersModule],
  providers: [
    { provide: APP_FILTER, useClass: RequestExceptionFilter },
    { provide: APP_INTERCEPTOR, useClass: RequestTimingInterceptor },
  ],
})
export class AppModule {}
