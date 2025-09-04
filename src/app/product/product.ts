import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  RouterModule } from '@angular/router';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product.html',
  styleUrls: ['./product.css']
})
export class Product {


  productList = [
    {id: 1, name: "Raiden Costume", price: "₱3254", brand: "Branded" },
    {id: 2, name: "Hutao Costume", price: "₱1780" , brand: "Branded"},
    {id: 3, name: "Yae Miko Costume", price: "₱2080" , brand: "Branded"},
    {id: 4, name: "Skirk Costume", price: "₱3109" , brand: "Branded"},
    {id: 5, name: "Mualani Costume", price: "₱2678" , brand: "Branded"}
  
  ]


}
