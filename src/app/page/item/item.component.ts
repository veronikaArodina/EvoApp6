import { Component } from '@angular/core';
import { Location } from '@angular/common'; 

@Component({
  selector: 'app-item',
  templateUrl: './item.component.html',
  styleUrl: './item.component.css'
})
export class ItemComponent {
    constructor(private location: Location) {}  

  goBack() {
    this.location.back();
  };
}
