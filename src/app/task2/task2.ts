import { Component } from '@angular/core';

@Component({
  selector: 'app-task2',
  standalone: false,
  templateUrl: './task2.html',
  styleUrl: './task2.css',
})
export class Task2 {
  selectedOpt:any;
 selectOption(eve:any){
  this.selectedOpt = eve.target.value;
 }
}
