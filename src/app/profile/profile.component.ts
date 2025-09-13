import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: any = {};

  ngOnInit(): void {
    // Load user data from localStorage or backend
    this.user = JSON.parse(localStorage.getItem('currentUser') || '{}');
  }

  updateProfile() {
    localStorage.setItem('currentUser', JSON.stringify(this.user));
    alert('Profile updated successfully!');
  }

  logout() {
    localStorage.removeItem('currentUser');
    window.location.href = '/login'; 
  }
}
