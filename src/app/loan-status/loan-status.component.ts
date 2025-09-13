import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-loan-status',
  templateUrl: './loan-status.component.html',
  styleUrls: ['./loan-status.component.css']
})
export class LoanStatusComponent implements OnInit {
  loans: any[] = [];

  ngOnInit(): void {
    
    this.loans = JSON.parse(localStorage.getItem('LoggedInUser') || '[]');

    this.loans = this.loans.map(loan => {
      if (!loan.status) {
        loan.status = 'Pending';
      }
      return loan;
    });

    
    localStorage.setItem('loans', JSON.stringify(this.loans));

    
    if (this.loans.length > 0) this.loans[0].status = 'Pending';
    if (this.loans.length > 1) this.loans[1].status = 'pending';

    
    localStorage.setItem('loans', JSON.stringify(this.loans));
  }
    deleteLoan(index: number) {
    if (confirm("Are you sure you want to delete this loan?")) {
      this.loans.splice(index, 1); 
      localStorage.setItem('loans', JSON.stringify(this.loans)); 
    }
  }
}

