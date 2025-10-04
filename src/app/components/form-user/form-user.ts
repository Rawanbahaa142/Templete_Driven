import { Component, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-form-user',
  standalone: false,
  templateUrl: './form-user.html',
  styleUrl: './form-user.css'
  
})
export class FormUser {
 @Output() user = { name: '', email: '', password: '' };
}
