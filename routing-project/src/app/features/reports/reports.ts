import { Component, input, OnInit } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-reports',
  styleUrl: './reports.css',
  templateUrl: './reports.html',
})
export class Reports implements OnInit {
  title = input.required<string>();
  description = input.required<string>();
  permissions = input.required<string[]>();

  ngOnInit(): void {
    console.log('Title do reports: ' + this.title());
    console.log('Description do reports: ' + this.description());
    console.log('Permissions do reports: ' + this.permissions());
  }
}
