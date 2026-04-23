import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { GisService } from 'src/app/core/services/gis.service';
import moment from 'moment';

@Component({
  selector: 'app-trabajo-campo-registro',
  templateUrl: './trabajo-campo-registro.component.html',
  styleUrls: ['./trabajo-campo-registro.component.css']
})
export class TrabajoCampoRegistroComponent implements OnInit {

  registro:any = {}
  formGroup: FormGroup; 

  myFiles:string [] = [];
  listaTipoTrabajos:any[] = []

  flagError = false
  messageError = ""

  constructor(
    public dialogRef: MatDialogRef<TrabajoCampoRegistroComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    // private fb: FormBuilder,
    // private uploadFilesService:UploadFilesService,
    private gisService:GisService,
    // private http: HttpClient
  ) { }

  ngOnInit() {
    this.registro = this.data;
    this.gisService.listarCombo$({option:1}).subscribe(result => {
      let listado = result
      this.listaTipoTrabajos = []
      this.listaTipoTrabajos.push({codigo:0, descripcion: '- Seleccione -'})
      listado.forEach(element => this.listaTipoTrabajos.push(element))
    })

    this.formGroup = new FormGroup({
      tipoTrabajoID: new FormControl(0, [Validators.required, Validators.min(1)]),
      fecha: new FormControl(moment().format('YYYY-MM-DD'), [Validators.required]),
      hora: new FormControl(moment().format('HH:mm'), [Validators.required]),
      descripcion: new FormControl("", [Validators.required]),
      file: new FormControl('', [Validators.required])
    });
  }

  get f(){
    return this.formGroup.controls;
  }
     
  onFileChange(event) {
    this.myFiles = []
    for (var i = 0; i < event.target.files.length; i++) { 
        this.myFiles.push(event.target.files[i]);
    }
  }
      
  enviar(){
    this.flagError = false
    const formData = new FormData();
    const datos = this.formGroup.value
 
    formData.append('tipoTrabajoID', datos.tipoTrabajoID)
    formData.append('fecha', datos.fecha)
    formData.append('hora', moment(datos.hora,'HH:mm').format('HH:mm'))
    formData.append('descripcion', datos.descripcion)
    formData.append('latitud', this.registro.latitud)
    formData.append('longitud', this.registro.longitud)
    formData.append('ruta','-')
    
    for (var i = 0; i < this.myFiles.length; i++) { 
      formData.append("file[]", this.myFiles[i]);
    }

    this.gisService.trabajoCampoRegistro$(formData).subscribe(result => {
      this.dialogRef.close({isOK:!this.flagError,layerID:datos.tipoTrabajoID===3 ? 4 : 5});
    },error => {
      this.flagError = true
      this.messageError = error.error.message
    })
  }

}
