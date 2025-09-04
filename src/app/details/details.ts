import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {  RouterModule } from '@angular/router';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details {
  productDetail = [
    {id:1, name: "Raiden Shogun Costume", brand: "Uwowo", detail: "The Raiden Shogun costume by Uwowo is a high-quality cosplay outfit inspired by the popular character from Genshin Impact. Designed with accuracy and elegance, it features detailed embroidery, layered fabrics, and vibrant colors that capture the essence of the Electro Archon’s iconic look. Uwowo is known for its craftsmanship, making this costume comfortable to wear while staying true to the game design, making it a favorite choice for cosplayers who want an authentic Raiden Shogun experience."},
    {id:2, name: "Hutao Costume", brand: "Uwowo", detail: "The Hu Tao costume by Uwowo faithfully recreates the playful yet elegant design of the 77th Director of the Wangsheng Funeral Parlor. With its dark patterned coat, detailed accessories, and traditional Chinese influences, the costume highlights Hu Tao’s mysterious yet lively personality. Uwowo’s attention to detail ensures both accuracy and comfort, making it an excellent choice for fans of this mischievous Pyro character."},
    {id:3, name: "Yae Miko Costume", brand: "Uwowo", detail: "The Yae Miko costume by Uwowo captures the graceful and refined aura of the Guuji of the Grand Narukami Shrine. Crafted with flowing fabrics, pink hues, and ornate shrine maiden details, the outfit reflects her elegance and authority. Uwowo brings out the beauty of Yae Miko’s design while ensuring quality materials and wearability, perfect for cosplayers seeking a blend of sophistication and authenticity."},
    {id:4, name: "Skirk Costume", brand: "Uwowo", detail: "The Skirk costume by Uwowo embodies the mysterious mentor of Tartaglia, combining elegance with a darker aesthetic. With intricate patterns, layered pieces, and a striking color palette, the design reflects Skirk’s enigmatic personality and connection to the Abyss. Uwowo’s craftsmanship enhances the costume’s dramatic style, making it a standout choice for cosplayers drawn to rare and lesser-seen Genshin characters."},
    {id:5, name: "Mualani Costume", brand: "Uwowo", detail: "The Mualani costume by Uwowo showcases the fresh and lively design of Fontaine’s Hydro character. Inspired by aquatic motifs and Fontaine fashion, the costume features vibrant colors, detailed accessories, and a graceful silhouette that reflects her connection to water. Uwowo ensures accuracy to her in-game appearance while providing comfortable wear for conventions or photoshoots."}
  ];

  product: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.productDetail.find(p => p.id === id);
  }
}
