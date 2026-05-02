import { Component, Input } from '@angular/core';
import { categoryLabels } from '../../../core/services/utils/category-labels';
import { Category, HistoryItem } from '../../../core/interfaces/transaction.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-history-chart-card',
  imports: [CommonModule],
  templateUrl: './history-chart-card.component.html',
  styleUrls: ['./history-chart-card.component.scss'],
  standalone: true,
})
export class HistoryChartCardComponent {
  @Input() history: HistoryItem[] = [];
  @Input() categories: Category[] = [];
  categoryLabels = categoryLabels;

  getCategoryColor(categoryName: string, type: string): string {
    const category = this.categories.find(cat => cat.name === categoryName && cat.type === type);
    return category?.color || (type === 'income' ? '#1e9e6a' : '#e74c3c');
  }
}
