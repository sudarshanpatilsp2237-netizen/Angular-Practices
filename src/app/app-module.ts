import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './header/header';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Titles } from './titles/titles';
import { Task2 } from './task2/task2';
import { Task3 } from './task3/task3';
import { CommonModule } from '@angular/common';
import { Task4 } from './task4/task4';
import { Task5 } from './task5/task5';



@NgModule({
  declarations: [
    App,
    Header,
    Titles,
    Task2,
    Task3,
    Task4,
    Task5,
   
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
