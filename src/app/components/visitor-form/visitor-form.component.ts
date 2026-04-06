import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { VisitorService } from '../../services/visitor.service';
import { AuthService } from '../../services/auth.service';
import { Visitor } from '../../models/visitor.model';

@Component({
  selector: 'app-visitor-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './visitor-form.component.html',
  styleUrl: './visitor-form.component.css'
})
export class VisitorFormComponent implements OnInit {
  visitor: Visitor = {
    referredBy: '',
    participatesCellGroup: false,
    cellLeaderName: '',
    fullName: '',
    phoneNumber: '',
    address: '',
    dateOfBirth: '',
    maritalStatus: 'Solteiro',
    prayerRequest: ''
  };

  successMessage: string = '';
  errorMessage: string = '';
  currentUser: any;

  constructor(
    private visitorService: VisitorService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
    }
  }

  onCellGroupChange(): void {
    if (!this.visitor.participatesCellGroup) {
      this.visitor.cellLeaderName = '';
    }
  }

  saveVisitor(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.visitor.fullName || !this.visitor.phoneNumber || !this.visitor.address) {
      this.errorMessage = 'Por favor, preencha todos os campos obrigatórios';
      return;
    }

    if (this.visitor.participatesCellGroup && !this.visitor.cellLeaderName) {
      this.errorMessage = 'Por favor, informe o nome do líder da célula';
      return;
    }

    this.visitor.registeredBy = this.currentUser?.email;
    this.visitorService.addVisitor(this.visitor);

    this.successMessage = 'Visitante cadastrado com sucesso!';
      this.resetForm();

    setTimeout(() => {
      this.successMessage = '';
    }, 3000);
  }

  resetForm(): void {
    this.visitor = {
      referredBy: '',
      participatesCellGroup: false,
      cellLeaderName: '',
      fullName: '',
      phoneNumber: '',
      address: '',
      dateOfBirth: '',
      maritalStatus: 'Solteiro',
      prayerRequest: ''
    };
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
