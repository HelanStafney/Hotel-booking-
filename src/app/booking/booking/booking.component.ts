import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css']
})
export class BookingComponent {
  bookingData = {
    userId: '',
    hotelId: '',
    checkIn: '',
    checkOut: ''
  };

  constructor(private http: HttpClient) {}
  bookHotel(): void {
    console.log("Sending booking request:", this.bookingData); // Debugging
  
    this.http.post('http://localhost:8080/booking/book', this.bookingData)
      .subscribe({
        next: (response) => {
          alert('Booking Successful!');
          console.log('Response:', response);
        },
        error: (error) => {
          console.error('Booking Error:', error);
          alert('Booking Failed! See console for details.');
        }
      });
  }
  
}
