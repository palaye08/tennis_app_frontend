import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Match } from '../models/match.model';

export interface PageResponse<T> {
  content: T[];
  pageable: any;
  last: boolean;
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
  first: boolean;
  numberOfElements: number;
  empty: boolean;
}

export interface ApiResponse<T> {
  data: T;
  code: number;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class MatchService {
  private apiUrl = 'http://localhost:8081/api/v1/matches';

  constructor(private http: HttpClient) { }

  getAll(page: number = 0, size: number = 10): Observable<PageResponse<Match>> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    return this.http.get<ApiResponse<PageResponse<Match>>>(this.apiUrl, { params })
      .pipe(map(response => response.data));
  }

  getById(id: number): Observable<Match> {
    return this.http.get<ApiResponse<Match>>(`${this.apiUrl}/${id}`)
      .pipe(map(response => response.data));
  }

  create(match: Match): Observable<Match> {
    return this.http.post<ApiResponse<Match>>(this.apiUrl, match)
      .pipe(map(response => response.data));
  }

  update(id: number, match: Match): Observable<Match> {
    return this.http.put<ApiResponse<Match>>(`${this.apiUrl}/${id}`, match)
      .pipe(map(response => response.data));
  }

  delete(id: number): Observable<void> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`)
      .pipe(map(response => response.data));
  }
}
