import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface ContactInfo {
  title: string;
  content: string;
}

@Component({
  selector: 'app-contact',
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnInit {
  form = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  submitted = false;
  contactInfo: ContactInfo[] = [];

  ngOnInit(): void {
    this.contactInfo = [
      {
        title: 'Our Location',
        content: '123 Travel Street, Adventure City, AC 12345'
      },
      {
        title: 'Email Us',
        content: 'support@tourismalportal.com'
      },
      {
        title: 'Hours',
        content: 'Mon-Fri: 9AM-6PM, Sat-Sun: 10AM-4PM'
      }
    ];
  }

  onSubmit(): void {
    if (this.form.name && this.form.email && this.form.message) {
      console.log('Form submitted:', this.form);
      this.submitted = true;
      setTimeout(() => {
        this.submitted = false;
        this.form = { name: '', email: '', phone: '', subject: '', message: '' };
      }, 3000);
    }
  }
}
