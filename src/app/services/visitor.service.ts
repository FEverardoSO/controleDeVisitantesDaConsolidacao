import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Visitor } from '../models/visitor.model';

@Injectable({
  providedIn: 'root'
})
export class VisitorService {
  private visitors: Visitor[] = [];
  private visitorsSubject = new BehaviorSubject<Visitor[]>([]);
  public visitors$ = this.visitorsSubject.asObservable();

  constructor() {
    this.loadVisitorsFromStorage();
  }

  private loadVisitorsFromStorage(): void {
    const stored = localStorage.getItem('visitors');
    if (stored) {
      this.visitors = JSON.parse(stored);
      this.visitorsSubject.next(this.visitors);
    }
  }

  private saveVisitorsToStorage(): void {
    localStorage.setItem('visitors', JSON.stringify(this.visitors));
  }

  addVisitor(visitor: Visitor): void {
    const newVisitor: Visitor = {
      ...visitor,
      id: Date.now().toString(),
      registeredAt: new Date()
    };
    this.visitors.push(newVisitor);
    this.saveVisitorsToStorage();
    this.visitorsSubject.next([...this.visitors]);
  }

  getVisitors(): Visitor[] {
    return this.visitors;
  }

  getVisitorsObservable(): Observable<Visitor[]> {
    return this.visitors$;
  }

  deleteVisitor(id: string): void {
    this.visitors = this.visitors.filter(v => v.id !== id);
    this.saveVisitorsToStorage();
    this.visitorsSubject.next([...this.visitors]);
  }

  updateVisitor(id: string, visitor: Visitor): void {
    const index = this.visitors.findIndex(v => v.id === id);
    if (index > -1) {
      this.visitors[index] = { ...visitor, id };
      this.saveVisitorsToStorage();
      this.visitorsSubject.next([...this.visitors]);
    }
  }
}
