import { environment } from '../../../../environments/environment';
import { UserProfile } from '../../interfaces/interface.profile';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private apiUrl = `${environment.apiUrl}/profile`;

  constructor(private http: HttpClient) {}

  // Obter perfil completo
  getProfile(): Observable<{ user: UserProfile }> {
    return this.http.get<{ user: UserProfile }>(this.apiUrl);
  }

  // Atualizar perfil completo
  updateFullProfile(profile: UserProfile): Observable<UserProfile> {
    return this.http.patch<UserProfile>(`${this.apiUrl}/full`, profile);
  }

  // Atualizações específicas
  updateBasicInfo(data: Partial<UserProfile>): Observable<UserProfile> {
    return this.http.patch<UserProfile>(`${this.apiUrl}/basic`, data);
  }

  updateProfessionalInfo(data: Partial<UserProfile>): Observable<UserProfile> {
    return this.http.patch<UserProfile>(`${this.apiUrl}/professional`, data);
  }

  updateFinancialGoals(data: Partial<UserProfile>): Observable<UserProfile> {
    return this.http.patch<UserProfile>(`${this.apiUrl}/financial`, data);
  }

  updateNotificationSettings(data: Partial<UserProfile>): Observable<UserProfile> {
    return this.http.patch<UserProfile>(`${this.apiUrl}/notifications`, data);
  }

  updateInterfaceSettings(data: Partial<UserProfile>): Observable<UserProfile> {
    return this.http.patch<UserProfile>(`${this.apiUrl}/interface`, data);
  }

  updateAvatar(avatar: string): Observable<UserProfile> {
    return this.http.patch<UserProfile>(`${this.apiUrl}/avatar`, { avatar });
  }

  // Alterar senha
  changePassword(currentPassword: string, newPassword: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/password`, { currentPassword, newPassword });
  }

  // Deletar conta
  deleteAccount(password: string): Observable<any> {
    return this.http.delete(this.apiUrl, { body: { password } });
  }
}
