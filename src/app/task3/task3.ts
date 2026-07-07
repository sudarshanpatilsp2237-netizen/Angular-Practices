import { Component } from '@angular/core';

@Component({
  selector: 'app-task3',
  standalone: false,
  templateUrl: './task3.html',
  styleUrl: './task3.css',
})
export class Task3 {
    selectedOpt:any;
    selectOption(eve:any){
      this.selectedOpt = eve.target.value;
      console.log(this.selectedOpt);
      
    }
}
