import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { GisService } from 'src/app/core/services/gis.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-trabajo-campo-fotos',
  templateUrl: './trabajo-campo-fotos.component.html',
  styleUrls: ['./trabajo-campo-fotos.component.css']
})
export class TrabajoCampoFotosComponent implements OnInit {

  registro:any = {}
  listaFotos:any[] = []
  urlImages = environment.api + 'uploads/'

  constructor(
    public dialogRef: MatDialogRef<TrabajoCampoFotosComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private gisService:GisService,
  ) { }

  ngOnInit() {
    this.registro = this.data;
    this.urlImages += this.registro.directorio + "/"
    this.gisService.trabajoCampoImagenes$({directorio: this.registro.directorio}).subscribe(result => {
      this.listaFotos = result.data
    })
  }

}
