import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  title = 'controle-visitante-consolidacao';

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    // Carregar dados de teste se não existirem usuários
    const users = localStorage.getItem('users');
    if (!users) {
      // Criar usuários de teste
      this.authService.register('admin@teste.com', 'admin123', 'Administrador Teste', true);
      this.authService.register('usuario@teste.com', 'user123', 'Usuário Teste', false);
      
      // Criar alguns visitantes de teste
      const visitorService = (this.authService as any as { visitors: any[] }).visitors;
      if (!localStorage.getItem('visitors')) {
        const testVisitors = [
          {
            id: '1',
            referredBy: 'João Silva',
            participatesCellGroup: true,
            cellLeaderName: 'Maria Santos',
            fullName: 'Pedro Oliveira',
            phoneNumber: '(11) 98765-4321',
            address: 'Rua das Flores, 123 - São Paulo',
            dateOfBirth: '1990-05-15',
            maritalStatus: 'Casado',
            prayerRequest: 'Pedir bênção para meu trabalho',
            registeredAt: new Date().toISOString(),
            registeredBy: 'admin@teste.com'
          },
          {
            id: '2',
            referredBy: 'Ana Costa',
            participatesCellGroup: false,
            cellLeaderName: '',
            fullName: 'Carlos Mendes',
            phoneNumber: '(21) 99876-5432',
            address: 'Avenida Paulista, 456 - São Paulo',
            dateOfBirth: '1985-08-20',
            maritalStatus: 'Solteiro',
            prayerRequest: 'Saúde para toda família',
            registeredAt: new Date().toISOString(),
            registeredBy: 'admin@teste.com'
          }
        ];
        localStorage.setItem('visitors', JSON.stringify(testVisitors));
      }
    }
  }
}
