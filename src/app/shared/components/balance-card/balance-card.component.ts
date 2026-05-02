import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-balance-card',
  imports: [CommonModule],
  templateUrl: './balance-card.component.html',
  styleUrls: ['./balance-card.component.scss'],
  standalone: true,
})
export class BalanceCardComponent {
  @Input() balance!: number;
}
