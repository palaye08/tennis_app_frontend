import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatchService, PageResponse } from '../../services/match.service';
import { Match } from '../../models/match.model';

@Component({
  selector: 'app-match-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './match-list.component.html',
  styleUrls: ['./match-list.component.css']
})
export class MatchListComponent implements OnInit {
  matches: Match[] = [];
  currentPage: number = 0;
  pageSize: number = 5;
  totalPages: number = 0;
  totalElements: number = 0;
  isLoading: boolean = false;

  constructor(private matchService: MatchService) {}

  ngOnInit(): void {
    this.loadMatches();
  }

  loadMatches(): void {
    this.isLoading = true;
    this.matchService.getAll(this.currentPage, this.pageSize).subscribe({
      next: (response: PageResponse<Match>) => {
        this.matches = response.content;
        this.totalPages = response.totalPages;
        this.totalElements = response.totalElements;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des matchs', error);
        this.isLoading = false;
        // Mock data for display if backend is not available
        this.mockData();
      }
    });
  }
  
  mockData() {
     this.matches = [
          { id: 1, num: 'Match A', nombreDeSet: 3, statut: 'EN_COURS', createdAt: new Date().toISOString() },
          { id: 2, num: 'Match B', nombreDeSet: 5, statut: 'TERMINE', createdAt: new Date().toISOString() },
          { id: 3, num: 'Match C', nombreDeSet: 3, statut: 'A_VENIR', createdAt: new Date().toISOString() }
        ];
        this.totalPages = 1;
  }

  deleteMatch(id: number | undefined): void {
    if (id && confirm('Êtes-vous sûr de vouloir supprimer ce match ?')) {
      this.matchService.delete(id).subscribe({
        next: () => {
          this.loadMatches();
        },
        error: (error) => {
          console.error('Erreur lors de la suppression', error);
        }
      });
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
      this.loadMatches();
    }
  }

  prevPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.loadMatches();
    }
  }
  
  getStatusClass(status: string): string {
    switch (status) {
      case 'EN_COURS': return 'badge-warning';
      case 'TERMINE': return 'badge-success';
      case 'A_VENIR': return 'badge-info';
      default: return 'badge-secondary';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'EN_COURS': return 'En Cours';
      case 'TERMINE': return 'Terminé';
      case 'A_VENIR': return 'À Venir';
      default: return status;
    }
  }
}
