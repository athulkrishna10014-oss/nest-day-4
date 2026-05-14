import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../api-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cardet',
  imports: [CommonModule],
  templateUrl: './cardet.html',
  styleUrl: './cardet.css',
})
export class Cardet implements OnInit {
  product: any;

  constructor(
    private route: ActivatedRoute,
    private api: ApiService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    this.api.getfakeitemsid(id).subscribe((res) => {
      this.product = res;
    });
  }
}