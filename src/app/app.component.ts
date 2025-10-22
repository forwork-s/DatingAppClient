import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true, // ✅ חשוב מאוד
  imports: [CommonModule, FormsModule], // ✅ כאן מוסיפים את ה-FormsModule
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Dating App Client';

  registerModel = {
    displayName: '',
    email: '',
    password: ''
  };

  loginModel = {
    email: '',
    password: ''
  };

  register() {
    console.log('📝 Registration data:', this.registerModel);
    alert(`נרשמת בהצלחה, ${this.registerModel.displayName}!`);
  }

  login() {
    console.log('🔐 Login data:', this.loginModel);
    alert(`ברוך הבא ${this.loginModel.email}!`);
  }
}
