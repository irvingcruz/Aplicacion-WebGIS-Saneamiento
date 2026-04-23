import { HttpClient, HttpRequest, HttpEvent } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UploadFilesService {
  private readonly baseUrl: string = environment.api + '';
//   private headers: HttpHeaders;

  constructor(private httpClient: HttpClient) {
    // this.headers = this.httpUtils.getHTTPHeaders();
  }

  upload(files: FileList): Observable<HttpEvent<any>> {
    const formData: FormData = new FormData();

    for (let i = 0; i < files.length; i++) {
    //   this.upload(i, files[i]);
      formData.append('file'+i, files[i]);    
    }
    // files.forEach(file => {
    //     formData.append('file', file);    
    // })

    console.log(formData)

    const req = new HttpRequest('POST', `${this.baseUrl}upload`, formData, {
      reportProgress: true,
      responseType: 'json'
    });

    return this.httpClient.request(req);
  }

  getFiles(): Observable<any> {
    return this.httpClient.get(`${this.baseUrl}files`);
  }

}
