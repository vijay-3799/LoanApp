import { Component } from '@angular/core';

@Component({
  selector: 'app-repayment',
  templateUrl: './repayment.component.html',
  styleUrls: ['./repayment.component.css']
})
export class RepaymentComponent {
  repayment: { loanId: string; amount: number; method: string } = {
  loanId: '',
  amount: 0,
  method: 'UPI'
};


  message: string | null = null;

  makePayment() {
    this.message = `Payment of ₹${this.repayment.amount} for Loan ID ${this.repayment.loanId} is successful via ${this.repayment.method}.`;
    this.repayment = { loanId: '', amount: 0, method: 'UPI' };
  }
}
