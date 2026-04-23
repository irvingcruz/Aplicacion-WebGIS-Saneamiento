import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BaseService {

  constructor(
    private httpClient: HttpClient
  ) { }

  public listadoGeoJson$ = (fileGeojson:string): Observable<any> => this.httpClient.get('assets/gis/' + fileGeojson + '.geojson')
}