
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-update-profile',
  standalone: false,
  templateUrl: './update-profile.html',
  styleUrls: ['./update-profile.css']
})
export class UpdateProfileComponent implements OnInit {
  user = {
    first_name: '',
    last_name: '',
    phone: '',
    email: ''
  };

  private userId = 348; 

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadProfile();
  }

  loadProfile() {
    const profileUrl = `https://full.faedg.com/public/api/client/profile/${this.userId}`;
    this.http.get(profileUrl).subscribe({
      next: (response: any) => {
        this.user = {
          first_name: response.first_name || '',
          last_name: response.last_name || '',
          phone: response.phone || '',
          email: response.email || ''
        };
      },
      error: (error) => {
        console.error('Failed to load profile:', error);
      }
    });
  }

  onUpdate(form: any) {
    if (form.valid) {
      const updateUrl = `https://full.faedg.com/public/api/client/profile/${this.userId}`;
      this.http.put(updateUrl, this.user).subscribe({
        next: (response) => {
          console.log('Profile updated successfully:', response);
        },
        error: (error) => {
          console.error('Update failed:', error);
        }
      });
    } else {
      console.log('Form invalid');
    }
  }
}