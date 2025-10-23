import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent implements OnInit, OnChanges {
  @Input() message: any;
  @Input() productDetail: any = {};
  @Output() added = new EventEmitter<any>();
  @Input() user!: { name: string };
  showContent: boolean = true;

  addedToCart() {
    this.added.emit(this.productDetail.id);
  }

  ngOnChanges() {
    console.log('ngOnChanges');
  }

  ngOnInit() {
    console.log('ngOnInit');
  }
}
