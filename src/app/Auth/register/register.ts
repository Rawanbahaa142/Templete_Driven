
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  standalone: false,
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  user = {
    first_name: '',
    last_name: '',
    phone: '',
    email: '',
    password: '',
    confirm_password: ''
  };

  constructor(private http: HttpClient) {}

  onRegister(form: any) {
    if (form.valid && this.user.password === this.user.confirm_password) {
      const registerUrl = 'https://full.faedg.com/public/api/client/customer_register';
      this.http.post(registerUrl, this.user).subscribe({
        next: (response) => {
          console.log('Registration successful:', response);
        },
        error: (error) => {
          console.error('Registration failed:', error);
        }
      });
    } else {
      console.log('Form invalid or passwords don\'t match');
    }
  }
}