import {
  Controller,
  Post,
  Param,
  UseGuards,
  Get,
  Request,
  Body,
} from '@nestjs/common';

import { FinesService } from './fines.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('fines')
@UseGuards(JwtAuthGuard, RolesGuard)  
@Roles('LIBRARIAN')
export class FinesController {
@Post('pay/:fineId')
@Roles('LIBRARIAN')
recordPayment(
  @Param('fineId') fineId: string,
  @Body('paymentAmount') paymentAmount: number,
) {
  return this.finesService.recordPayment(fineId, paymentAmount);
}
@Get('my-fines')
@Roles('PATRON')
getMyFines(@Request() req:any) {
  const userId = req.user.userId;
  return this.finesService.getMyFines(userId);
}
    @Get()
getAllFines() {
  return this.finesService.getAllFines();
}
  constructor(private readonly finesService: FinesService) {}

  @Post('calculate/:borrowId')
  calculateFine(@Param('borrowId') borrowId: string) {
    return this.finesService.calculateFine(borrowId);
  }
}
