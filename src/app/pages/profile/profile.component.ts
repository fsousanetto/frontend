import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { UserProfile } from '../../core/interfaces/interface.profile';
import { SnackbarService } from '../../core/services/snackbar.service';
import { Router } from '@angular/router';
import { MenuComponent } from '../menu/menu.component';
import { HeaderComponent } from '../header/header.component';
import { ProfileService } from '../../core/services/profile/profile.service';
import { CommonModule, Location } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, ReactiveFormsModule, HeaderComponent, MenuComponent],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
  standalone: true,
})
export class ProfileComponent implements OnInit {
  profileForm!: FormGroup;
  passwordForm!: FormGroup;
  avatarPreview: string | ArrayBuffer | null = null;
  user!: UserProfile;

  private isAuthErrorHandled = false;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private profileService: ProfileService,
    private snackBarService: SnackbarService,
    private route: Router,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.initForms();
  }

  initForms(): void {
    this.profileForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      lastname: [''],
      email: ['', [Validators.email]],
      phone: ['', [Validators.pattern(/^\d{10,15}$/)]],
      birthDate: [''],
      occupation: [''],
      company: [''],
      monthlyIncome: [null, [Validators.min(0)]],
      dependents: [0, [Validators.min(0)]],
      city: [''],
      state: [''],
      country: ['Brasil'],
      currency: ['BRL', Validators.required],
      monthlyBudget: [null, [Validators.min(0)]],
      financialGoals: [''],
      emailNotifications: [true],
      pushNotifications: [true],
      weeklyReports: [true],
      monthlyReports: [true],
      theme: ['light'],
      language: ['pt-BR'],
      avatar: ['']
    });

    this.passwordForm = this.fb.group({
      currentPassword: ['', [Validators.required]],
      newPassword: ['',
        Validators.required,
        Validators.minLength(6),
        Validators.pattern(/^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.*[0-9]).{6,}$/)
      ]
    });
  }

  loadProfile(): void {
  this.profileService.getProfile().subscribe((res) => {
    this.user = res.user;
    this.avatarPreview = this.user.avatar
      ? this.user.avatar
      : '/img/avatar-default.png';

    this.profileForm.patchValue(this.user);
  });
}

  changePassword(): void {
    if (this.passwordForm.valid) {
      this.http.patch('/profile/password', this.passwordForm.value).subscribe({
        next: () => {
          this.snackBarService.openSuccessSnackBar(
            'Senha alterada com sucesso!'
          );
        },
        error: (error) => {
          this.snackBarService.openErrorSnackBar(
            'Erro ao alterar a senha. Tente novamente.'
          );
        }
      })
    }
  }

  onAvatarSelected(event: any): void {
    const file: File = event.target.files[0];
    if (!file) return;

    // Limitar o tamanho do arquivo a 5MB
    const maxSizeMB = 5 * 1024 * 1024;
    if (file.size > maxSizeMB) {
      this.snackBarService.openErrorSnackBar('A imagem deve ter no máximo 5MB')
    }

    const reader = new FileReader();
    reader.onload = (e: any) => {
      const img = new Image();
      img.src = e.target.result;

      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const maxSize = 200;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxSize) {
            height *= maxSize / width;
            width = maxSize;
          }
        } else {
          if (height > maxSize) {
            width *= maxSize / height;
            height = maxSize;
          }
        }

        canvas.width = width;
        canvas.height = height;
        ctx?.drawImage(img, 0, 0, width, height);

        this.avatarPreview = canvas.toDataURL('image/png');
        this.profileForm.patchValue({ avatar: this.avatarPreview });
      }
    }
    reader.readAsDataURL(file);
  }

  saveProfile(): void{
    if (this.profileForm.valid) {
      this.profileService.updateFullProfile(this.profileForm.value).subscribe({
        next: (res: UserProfile) => {
          this.user = res;
          this.snackBarService.openSuccessSnackBar(
            'Perfil atualizado com sucesso!'
          );
        },
        error: (error) => {
          console.error('Erro ao atualizar o perfil:', error);
          this.snackBarService.openErrorSnackBar(
            'Erro ao atualizar o perfil. Tente novamente.'
          );
        }
      });
    }
  }

  deleteAccount(): void {
    const confirmDelete = confirm(
      'Tem certeza que deseja deletar sua conta? Esta ação é irreversível!'
    );

    if (confirmDelete) {
      const password = this.passwordForm.value.currentPassword;
      if (!password) {
        alert('Informe sua senha para confirmar a exclusão da conta.');
        return;
      }

      this.http.delete('/profile', { body: { password } }).subscribe({
        next: () => {
          this.snackBarService.openSuccessSnackBar(
            'Conta deletada com sucesso. Sentiremos sua falta!'
          );
          this.route.navigate(['/auth/login']);
        },
        error: () => {
          this.snackBarService.openErrorSnackBar(
            'Erro ao deletar a conta. Verifique sua senha e tente novamente.'
          );
        }
      });
    } else {
      alert('Ação de exclusão cancelada.');
    }
  }

  toGoBack() {
    this.location.back()
  }

}
