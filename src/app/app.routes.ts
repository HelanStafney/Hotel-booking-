import { RouterModule, Routes } from '@angular/router';
import { BookingComponent } from './booking/booking/booking.component';
import { HotelsComponent } from './hotels/hotels/hotels.component';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { NgModule } from '@angular/core';


export const routes: Routes = [
    { path: 'hotels', component: HotelsComponent },
    { path: 'booking', component: BookingComponent },
    { path: '', redirectTo: '/hotels', pathMatch: 'full' }
];
