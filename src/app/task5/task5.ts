import { Component } from '@angular/core';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-task5',
  standalone: false,
  templateUrl: './task5.html',
  styleUrl: './task5.css',
})
export class Task5 {
   box1: number = 0;
  box2: number = 0;

  error1: boolean = false;
  error2: boolean = false;

  chart: any;

  updateFromBox1() {

    if (this.box1 > 100) {
      this.error1 = true;
      return;
    }

    this.error1 = false;

    this.box2 = 100 - this.box1;
  }

  updateFromBox2() {

    if (this.box2 > 100) {
      this.error2 = true;
      return;
    }

    this.error2 = false;

    this.box1 = 100 - this.box2;
  }

  clearError() {
    this.error1 = false;
    this.error2 = false;
  }

  createChart() {

    if (this.chart) {
      this.chart.destroy();
    }

    this.chart = new Chart('pieChart', {
      type: 'pie',
      data: {
        labels: ['Box 1', 'Box 2'],
        datasets: [
          {
            data: [this.box1, this.box2],
            backgroundColor: ['gray', 'white'],
            borderColor: ['black', 'black'],
            borderWidth: 2
          }
        ]
      },
      options: {
        responsive: true
      }
    });
  }
}
