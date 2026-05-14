import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Itemcard } from '../itemcard/itemcard';
import { ApiService } from '../api-service';

@Component({
  selector: 'app-items',
  imports: [Itemcard],
  templateUrl: './items.html',
  styleUrl: './items.css',
})
export class Items implements OnInit {
  data: any[] = [];

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.apiService.getfakeitems().subscribe((res: any) => {
      this.data = res;
      this.cdr.detectChanges();
    });
  }
}