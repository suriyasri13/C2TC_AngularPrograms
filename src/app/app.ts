import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  name: string = 'Meenakshi college of Engineering College';
  location: string = '';
  message: string = '';
  courses: string[] = ['CSE','IT', 'ECE', 'EEE', 'MECH'];
  showCourses: boolean = false;

  showMessage() {
    this.message = 'Button is clicked successfully!';
  }

  toggleCourses() {
    this.showCourses = !this.showCourses;
  }
}
