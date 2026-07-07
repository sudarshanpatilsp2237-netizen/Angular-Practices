import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Header } from './header/header';
import { Task2 } from './task2/task2';
import { Task3 } from './task3/task3';
import { Task4 } from './task4/task4';
import { Task5 } from './task5/task5';



const routes: Routes = [
  {path:'header',component:Header},
  {path:'task2',component:Task2},
  {path:'task3',component:Task3},
  {path:'task4',component:Task4},
  {path:'task5',component:Task5}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
