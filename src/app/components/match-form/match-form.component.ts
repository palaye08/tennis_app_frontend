import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatchService } from '../../services/match.service';
import { Match } from '../../models/match.model';

@Component({
  selector: 'app-match-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './match-form.component.html',
  styleUrls: ['./match-form.component.css']
})
export class MatchFormComponent implements OnInit {
  matchForm: FormGroup;
  isEditMode: boolean = false;
  matchId?: number;
  isLoading: boolean = false;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private matchService: MatchService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.matchForm = this.fb.group({
      num: ['', Validators.required],
      nombreDeSet: [3, Validators.required],
      statut: ['A_VENIR', Validators.required]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.matchId = +idParam;
      this.loadMatch(this.matchId);
    }
  }

  loadMatch(id: number): void {
    this.isLoading = true;
    this.matchService.getById(id).subscribe({
      next: (match) => {
        this.matchForm.patchValue({
          num: match.num,
          nombreDeSet: match.nombreDeSet,
          statut: match.statut
        });
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur de chargement du match', error);
        this.errorMessage = 'Impossible de charger les détails du match.';
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.matchForm.invalid) {
      this.matchForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.successMessage = '';
    this.errorMessage = '';

    const matchData: Match = this.matchForm.value;

    if (this.isEditMode && this.matchId) {
      this.matchService.update(this.matchId, matchData).subscribe({
        next: () => {
          this.handleSuccess('Match mis à jour avec succès !');
        },
        error: (error) => {
          this.handleError(error, 'Erreur lors de la mise à jour du match.');
        }
      });
    } else {
      this.matchService.create(matchData).subscribe({
        next: () => {
          this.handleSuccess('Match créé avec succès !');
        },
        error: (error) => {
          this.handleError(error, 'Erreur lors de la création du match.');
        }
      });
    }
  }

  private handleSuccess(message: string): void {
    this.isLoading = false;
    this.successMessage = message;
    setTimeout(() => {
      this.router.navigate(['/matches']);
    }, 1500);
  }

  private handleError(error: any, defaultMessage: string): void {
    console.error(error);
    this.isLoading = false;
    this.errorMessage = defaultMessage;
  }
}
