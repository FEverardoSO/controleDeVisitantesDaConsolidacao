import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { VisitorService } from '../../services/visitor.service';
import { AuthService } from '../../services/auth.service';
import { ExportService } from '../../services/export.service';
import { Visitor } from '../../models/visitor.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  visitors: Visitor[] = [];
  filteredVisitors: Visitor[] = [];
  currentUser: any;
  searchTerm: string = '';
  sortBy: string = 'date';
  activeTab: 'statistics' | 'table' = 'statistics';

  statistics = {
    totalVisitors: 0,
    totalCellParticipants: 0,
    totalWithPrayerRequest: 0,
    lastVisitorDate: ''
  };

  constructor(
    private visitorService: VisitorService,
    private authService: AuthService,
    private exportService: ExportService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser || !this.currentUser.isAdmin) {
      this.router.navigate(['/login']);
      return;
    }

    this.loadVisitors();
  }

  loadVisitors(): void {
    this.visitorService.visitors$.subscribe(visitors => {
      this.visitors = visitors;
      this.filterVisitors();
      this.calculateStatistics();
    });
  }

  filterVisitors(): void {
    this.filteredVisitors = this.visitors.filter(v =>
      v.fullName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      v.phoneNumber.includes(this.searchTerm) ||
      v.address.toLowerCase().includes(this.searchTerm.toLowerCase())
    );

    this.sortVisitors();
  }

  sortVisitors(): void {
    switch (this.sortBy) {
      case 'name':
        this.filteredVisitors.sort((a, b) => a.fullName.localeCompare(b.fullName));
        break;
      case 'date':
        this.filteredVisitors.sort((a, b) =>
          new Date(b.registeredAt || 0).getTime() - new Date(a.registeredAt || 0).getTime()
        );
        break;
      case 'phone':
        this.filteredVisitors.sort((a, b) => a.phoneNumber.localeCompare(b.phoneNumber));
        break;
    }
  }

  onSearch(term: string): void {
    this.searchTerm = term;
    this.filterVisitors();
  }

  onSortChange(sortBy: string): void {
    this.sortBy = sortBy;
    this.sortVisitors();
  }

  calculateStatistics(): void {
    this.statistics.totalVisitors = this.visitors.length;
    this.statistics.totalCellParticipants = this.visitors.filter(v => v.participatesCellGroup).length;
    this.statistics.totalWithPrayerRequest = this.visitors.filter(v => v.prayerRequest).length;

    if (this.visitors.length > 0) {
      const latestVisitor = this.visitors.reduce((prev, current) =>
        new Date(current.registeredAt || 0) > new Date(prev.registeredAt || 0) ? current : prev
      );
      this.statistics.lastVisitorDate = new Date(latestVisitor.registeredAt || '').toLocaleDateString('pt-BR');
    }
  }

  exportTPDF(): void {
    this.exportService.exportToPDF(this.filteredVisitors);
  }

  exportToCSV(): void {
    this.exportService.exportToCSV(this.filteredVisitors);
  }

  exportToText(): void {
    this.exportService.exportToTXT(this.filteredVisitors);
  }

  exportToImage(): void {
    this.exportService.exportToImage(this.filteredVisitors);
  }

  deleteVisitor(id: string | undefined): void {
    if (id && confirm('Tem certeza que deseja deletar este visitante?')) {
      this.visitorService.deleteVisitor(id);
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  getAge(dateOfBirth: string): number | string {
    if (!dateOfBirth) return '-';
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const month = today.getMonth() - birthDate.getMonth();
    if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }
}
