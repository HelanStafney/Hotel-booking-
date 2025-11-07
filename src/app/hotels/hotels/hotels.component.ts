import { NgFor } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-hotels',
  imports: [NgFor],
  templateUrl: './hotels.component.html',
  styleUrl: './hotels.component.css'
})

export class HotelsComponent implements OnInit {
  http=inject(HttpClient);
  hotels: any[] = [];
  ngOnInit(): void {
    this.getHotels();
  }

  getHotels(): void {
    this.http.get<any[]>('http://localhost:8080/hotel/all').subscribe({
      next: (data) => {
        this.hotels = data;
      },
      error: (error) => {
        console.error('Error fetching hotels:', error);
      }
    });
  }}
