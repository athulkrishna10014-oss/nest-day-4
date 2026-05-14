import { Component } from '@angular/core';
// import { Card } from "../card/card";
import { Cards } from "../cards/cards";
import { productsData } from '../data';

@Component({
  selector: 'app-products',
  imports: [Cards],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  data = productsData;
}


