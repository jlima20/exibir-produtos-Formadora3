import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class Tab3Page implements OnInit {

  produtos: any[] = [];
  mostrar: boolean = false;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getProducts().subscribe(data => {
      this.produtos = data;
    });
  }

  toggleLista() {
    this.mostrar = !this.mostrar;
  }

}