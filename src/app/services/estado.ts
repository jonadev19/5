import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Estado } from '../interfaces/estado.interface';

@Injectable({
  providedIn: 'root'
})
export class EstadoService {
  private apiUrl = 'http://localhost:3000/api/estados';

  constructor(private http: HttpClient) {}

  obtenerEstados(): Observable<Estado[]> {
    return this.http.get<Estado[]>(this.apiUrl);
  }


}
