import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loan-application',
  templateUrl: './loan-application.component.html',
  styleUrls: ['./loan-application.component.css']
})
export class LoanApplicationComponent {

  constructor(private router: Router) {}

  fullName: string = '';
  amount: number = 0;
  type: string = '';
  duration: number = 0; 
  emi: number | null = null;
  aadharFile: File | null = null;
  panFile: File | null = null;

  onAadharFileChange(event: any) {
    this.aadharFile = event.target.files[0];
  }

  onPanFileChange(event: any) {
    this.panFile = event.target.files[0];
  }

  calculateEMI() {
    if (this.amount > 0 && this.duration > 0) {
      const annualInterestRate = 5;
      const monthlyRate = annualInterestRate / 12 / 100;
      const N = this.duration;
      const P = this.amount;
      this.emi = (P * monthlyRate * Math.pow(1 + monthlyRate, N)) / (Math.pow(1 + monthlyRate, N) - 1);
    } else {
      this.emi = null;
    }
  }

  applyLoan() {
    if (!this.fullName || !this.amount || !this.type || !this.duration) {
      alert('Please fill all required fields');
      return;
    }

    const loggedInUser = localStorage.getItem('loggedInUser');
    if (!loggedInUser) {
      alert('Please login first!');
      this.router.navigate(['/login']);
      return;
    }

    // Get all loans
    const loans = JSON.parse(localStorage.getItem('loans') || '[]');

    // Check if this user already applied
    const existingLoan = loans.find((loan: any) => loan.userEmail === loggedInUser);
    if (existingLoan) {
      alert('You have already applied for a loan. Only one loan per user is allowed.');
      return;
    }

    const newLoan = {
      id: loans.length + 1,
      userEmail: loggedInUser,
      fullName: this.fullName,
      amount: this.amount,
      type: this.type,
      duration: this.duration,
      aadhar: this.aadharFile?.name || '',
      pan: this.panFile?.name || '',
      status: 'Pending',
      emi: this.emi
    };

    loans.push(newLoan);
    localStorage.setItem('loans', JSON.stringify(loans));
    alert('Loan applied successfully!');

    // Clear form
    this.fullName = '';
    this.amount = 0;
    this.type = '';
    this.duration = 0;
    this.emi = null;
    this.aadharFile = null;
    this.panFile = null;

    this.router.navigate(['/loan-status']);
  }
}
