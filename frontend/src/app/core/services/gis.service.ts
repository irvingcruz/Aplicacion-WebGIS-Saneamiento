import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

// import { environment } from '../environment';
// import { HttpUtilsService } from '../../_base/crud';

@Injectable({
  providedIn: 'root',
})
export class GisService {
  private readonly baseUrl: string = environment.api + '';
  private headers: HttpHeaders;

  constructor(private httpClient: HttpClient) {
    // this.headers = this.httpUtils.getHTTPHeaders();
  }

  //   public obtenerRegistro$ = (id: number): Observable<any> =>
  //     this.httpClient.get(this.baseUrl + '/' + id, { headers: this.headers })
  public listarLayer$ = (datos: any): Observable<any> => this.httpClient.post(this.baseUrl + datos.cod, {}, { headers: this.headers })
  public listarLayerFilter$ = (datos: any): Observable<any> => this.httpClient.post(this.baseUrl + datos.cod + '_filter', datos, { headers: this.headers })
  // public listarS7Red$ = (datos: any): Observable<any> => this.httpClient.post(this.baseUrl + 's7red', datos, { headers: this.headers })
  public listarCombo$ = (datos: any): Observable<any> => this.httpClient.post(this.baseUrl + 'listarCombo', datos, { headers: this.headers })
  public trabajoCampoRegistro$ = (datos: any): Observable<any> => this.httpClient.post(this.baseUrl + 'trabajoCampoRegistro', datos, { headers: this.headers })
  public trabajoCampoListado$ = (datos: any): Observable<any> => this.httpClient.post(this.baseUrl + 'trabajoCampoListado', datos, { headers: this.headers })
  public trabajoCampoImagenes$ = (datos: any): Observable<any> => this.httpClient.post(this.baseUrl + 'trabajoCampoImagenes', datos, { headers: this.headers })
}
