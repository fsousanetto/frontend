import { categoryLabels } from './../../core/services/utils/category-labels';
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { UserService } from '../../core/services/user/user.service';
import { UserInterface } from '../../core/interfaces/user';
import { Category } from '../../core/interfaces/transaction.interface';
import { WalletService } from '../../core/services/wallet.service';
import { jwtDecode } from 'jwt-decode';
import { MenuComponent } from '../menu/menu.component';
import { HeaderComponent } from '../header/header.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wallet',
  imports: [CommonModule, MenuComponent, HeaderComponent],
  templateUrl: './wallet.component.html',
  styleUrls: ['./wallet.component.scss'],
  standalone: true,
})
export class WalletComponent implements OnInit {
  userName: string | null = null;
  user: UserInterface | null = null;

  loading = true;
  categories: Category[] = [];
  categoryLabels = categoryLabels;
  balance: number = 0;
  history: any[] = [];
  recent: any[] = [];
  showAddTransaction: boolean = false;
  showConfirmModal = false;
  transactionDelete: string | null = null;

  constructor(
    private http: HttpClient,
    private readonly route: Router,
    private readonly userService: UserService,
    private readonly walletService: WalletService,
  ) {}

  ngOnInit(): void {
    const token = localStorage.getItem('accessToken');

    if (token) {
      try {
        const decodedToken: any = jwtDecode(token);
      } catch (error) {
        console.error('Erro ao decodificar o token JWT:', error);
      }
    }

    this.getUserName();
  }

  getUserName(): void {
    const accessToken = localStorage.getItem('accessToken');

    if (accessToken) {
      try {
        const decodedToken: any = jwtDecode(accessToken);
        this.userName = decodedToken.name;
      } catch (error) {
        console.error('Erro ao decodificar o token JWT:', error);
      }
    } else {
      console.error('Token não encontrado no localStorage.');
    }
  }
}
