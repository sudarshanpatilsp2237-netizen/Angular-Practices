import { Component } from '@angular/core';

@Component({
  selector: 'app-task4',
  standalone: false,
  templateUrl: './task4.html',
  styleUrl: './task4.css',
})
export class Task4 {

  
    sectionHeader ='';
    sectionDetails = '';
    
    details : any[] =[];
    
  
 

  addSection(){
  let allData = {
      header : this.sectionHeader,
      data : this.sectionDetails
    }
   this.details.push(allData);
   this.sectionDetails = '';
   this.sectionHeader = '';
  }
}
