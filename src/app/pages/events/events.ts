import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-events',
  styleUrl: './events.css',
  templateUrl: './events.html',
})
export class Events {

weddingEvents = [
  {
    title: 'Haldi Ceremony',
    date: '26 February 2027',
    time: '10:00 AM onwards',
    venue: 'Barhpur, Farrukhabad',
    description: 'A beautiful celebration filled with love, laughter and the colours of turmeric.',
    icon: '🌼',
    quote: 'हल्दी के रंग में रंग जाएँ खुशियाँ, हर चेहरे पर मुस्कान सज जाए।'
  },
  {
    title: 'Mehndi Ceremony',
    date: '26 February 2027',
    time: '4:00 PM onwards',
    venue: 'Barhpur, Farrukhabad',
    description: 'An evening of music, colours and beautiful mehndi designs.',
    icon: '🌿',
    quote: 'हाथों की मेहंदी में सजेगा प्यार, यादगार बनेगा ये खूबसूरत त्योहार।'
  },
  {
    title: 'Wedding Ceremony',
    date: '27 February 2027',
    time: '6:00 PM onwards',
    venue: 'OM Party Lawn, Araul',
    description: 'Together with our families, we invite you to celebrate our forever.',
    icon: '💍',
    quote: 'सात फेरों का पवित्र बंधन, दो दिलों का जीवनभर का संगम।'
  }
];


}
