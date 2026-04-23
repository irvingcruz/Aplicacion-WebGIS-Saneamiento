import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatAccordion, MatDialog, MatPaginator, MatSort, MatTableDataSource } from '@angular/material';
import *  as L from 'leaflet'
import { forkJoin } from 'rxjs';
import { COLORES_RED, GEO_S7_RED } from 'src/app/core/constantes/constantes';
import { ItemFilterModel } from 'src/app/core/models/item.filter.model';
import { BaseService } from 'src/app/core/services/base.service';
import { ExcelService } from 'src/app/core/services/excel.service';
import { GisService } from 'src/app/core/services/gis.service';
import { FotoComponent } from './foto/foto.component';
import { InfoComponent } from './info/info.component';
import { TrabajoCampoFotosComponent } from './trabajocampo/trabajo-campo-fotos/trabajo-campo-fotos.component';
import { TrabajoCampoRegistroComponent } from './trabajocampo/trabajo-campo-registro/trabajo-campo-registro.component';

@Component({
  selector: 'app-mapping',
  templateUrl: './mapping.component.html',
  styleUrls: ['./mapping.component.css']
})
export class MappingComponent implements OnInit {

  mapa:any
  
  panelOpenState = false;

  @ViewChild('accordion',{static:true}) Accordion: MatAccordion

  // formGroupLayer: FormGroup; 
  formGroupFilter: FormGroup;
  formGroupFilterLatLng: FormGroup;

  // layerDisponibles:any = {}

  categoryList:any[] = []
  layerList:any[] = []
  layerFilter:any[] = []
  layerBase:any = {}
  accionSelected:number = 0
  marcadorLatLng:any = {}
  latLngDefault:number[] = [-5.6368062579,-78.532676696]

  constructor(
    private fb: FormBuilder,
    private baseService:BaseService,
    private gisService:GisService,
    private excelService:ExcelService,
    private ref: ChangeDetectorRef,
    public dialog: MatDialog,
  ) { 
  }

  ngOnInit() {
    this.initData();
    this.initFormFilter()
    this.initMapaBase()
    this.layerList.filter(f=>f.flagLocal && f.flagChecked).forEach(layer => {
      this.obtenerJson(layer)
    })
  }

  checkedLayer(checked:boolean,layer:any){
    if(checked){
      if(layer.mapa !== undefined){
        if(!this.mapa.hasLayer(layer.mapa)){
          this.mapa.addLayer(layer.mapa);
        }        
      }else{
        this.obtenerJson(layer)
      }
    }else{
      if(this.mapa.hasLayer(layer.mapa)){
        this.mapa.removeLayer(layer.mapa);
      }
    }
    layer.flagChecked = checked
    this.updateLayerFilter()
  }

  updateLayerFilter(){
    this.layerFilter = []
    this.layerFilter.push({codigo:0, descripcion: '- Seleccione -'})
    this.layerList.filter(f=>f.flagChecked && f.flagFilter).forEach(element => {
      this.layerFilter.push({codigo:element.id, descripcion: element.nombre})
    })
  }

  initData(){
    this.categoryList = [
      { id: 1, descripcion: 'Catastro Urbano/Rural' },
      { id: 2, descripcion: 'Sist. Técnico Agua E.' },
      { id: 3, descripcion: 'Sist. Técnico Alcantarillado E.' },
      { id: 4, descripcion: 'Trabajos en campo'},
    ]
    //tipoItemID: 1.Texto, 2.Entero, 3.Decimal, 4.Lista
    this.layerBase = { id: 0, cod: 'google', nombre: 'Mapa Base', flagChecked: true, mapa: undefined }
    this.layerList = [
      { 
        id: 1, cod: 's0_mza', nombre: 'Manzanas', flagLocal: true, flagChecked: true, categoryID: 1, mapa:undefined, flagFilter: false, itemsFilter: [],
        leyenda: [{label:'mza', color: '#C3C3C3'}]
      },
      { 
        id: 2, cod: 's5_red', nombre: 'Redes APCH', flagLocal: false, flagChecked: false, categoryID: 2, mapa:undefined, flagFilter: true, itemsFilter: [
          { tipoItemID: 2, itemID: 1, itemNombre: 'Diametro', itemField: 'diametro', itemValor: "", itemListaValores: [] },
          { tipoItemID: 1, itemID: 2, itemNombre: 'Material', itemField: 'material', itemValor: "", itemListaValores: [] },
          { tipoItemID: 4, itemID: 3, itemNombre: 'Estado', itemField: 'estado', itemValor: "", itemListaValores: [
            {codigo:"", descripcion:" - TODOS -"},
            {codigo:"BUENO", descripcion:"BUENO"},
            {codigo:"MALO", descripcion:"MALO"},
            {codigo:"REGULAR", descripcion:"REGULAR"}
          ] },
        ],
        leyenda: []
      },
      { 
        id: 3, cod: 's7_red', nombre: 'Redes AS', flagLocal: false, flagChecked: false, categoryID: 3, mapa:undefined, flagFilter: true, itemsFilter: [
          { tipoItemID: 2, itemID: 1, itemNombre: 'Diametro', itemField: 'diametro', itemValor: "", itemListaValores: [] },
          { tipoItemID: 1, itemID: 2, itemNombre: 'Material', itemField: 'material', itemValor: "", itemListaValores: [] }
        ],
        leyenda: []
      },
      {
        id: 4, cod: 's0_ins', nombre: 'Inspección', flagLocal: false, flagChecked: false, categoryID: 4, mapa:undefined, flagFilter: false, itemsFilter: [],
        leyenda: [{label:'...', color: '#ff7800'}]
      },
      {
        id: 5, cod: 's0_sup', nombre: 'Supervisión', flagLocal: false, flagChecked: false, categoryID: 4, mapa:undefined, flagFilter: false, itemsFilter: [],
        leyenda: [{label:'...', color: '#2B9C0B'}]
      }
    ]
  }

  obtenerJson(_layer:any){
    if(_layer.flagLocal){
      this.baseService.listadoGeoJson$(_layer.cod).subscribe(result => {
        _layer.mapa = L.geoJson(result, {
          style: (feature) => this.myStyle(1,feature),
          onEachFeature: (feature, layer) => this.onEachFeature(layer, _layer.id),
        }).addTo(this.mapa);
        this.mapa.fitBounds(_layer.mapa.getBounds());
      })
    }else{
      if(_layer.id === 4 || _layer.id === 5){
        this.gisService.trabajoCampoListado$({layerID:_layer.id}).subscribe( result => {
          const markerOptions = this.returnColorMarcador(_layer.id)
          _layer.mapa = L.geoJSON(result.data, {
            pointToLayer: function (feature, latlng) {
                return L.circleMarker(latlng, markerOptions);
            },	
            // style:estilo_monumentos,
            onEachFeature: (feature, layer) => this.onEachFeature(layer, _layer.id),
          }).addTo(this.mapa);;
        })
      }else{
        forkJoin([
          this.baseService.listadoGeoJson$(_layer.cod),
          this.gisService.listarLayer$({cod:_layer.cod}),
        ]).subscribe(result => {
          let geoJson = Object.assign({}, result[0])
          let resultJson = result[1]
          geoJson.features.forEach(element => {
            element.properties.diametro = resultJson.find(f=>parseInt(f.codigo) === element.properties.codigo).diametro
          })
          _layer.mapa = L.geoJson(geoJson, {
            style: (feature) => this.myStyle(2,feature),
            onEachFeature: (feature, layer) => this.onEachFeature(layer, _layer.id),
          }).addTo(this.mapa);
        })        
      }
    }
  }

  returnColorMarcador(layerID:number){
    let fillColor = ""
    switch(layerID){
      case 5:
        fillColor = "#2B9C0B"
        break
      default:
        fillColor = "#ff7800"
        break
    }
    return {
      radius: 8,
      fillColor: fillColor,
      color: "#000",
      weight: 1,
      opacity: 1,
      fillOpacity: 0.8
    };
  }

  selectAccionTollbar(accion:number){
    this.accionSelected = accion
    if(this.accionSelected !== 3){
      if(this.mapa.hasLayer(this.marcadorLatLng)){
        this.mapa.removeLayer(this.marcadorLatLng);
      }
    }
    if(this.accionSelected === 4){
      this.mapa.flyTo(this.latLngDefault,16)
    }else if(this.accionSelected === 3){
      this.initFormFilterLatLng()
    }
  }

  getTitleAccionSelected():string{
    switch(this.accionSelected){
      case 1://Info
        return "MODO: Ver información"
        break
      case 2://Foto
        return "MODO: Ver fotos"
        break
      case 3://LatLng
        return "MODO: Buscar coordenadas"
        break
      case 5://Google Maps
        return "MODO: Ver en Google Maps"
        break
      case 6://Trabajo en campo
        return "MODO: Registro de trabajo en campo"
        break
      default:
        return ""
    }
  }

  onEachFeature(layer, layerID){
    layer.on({
      click: () => this.mouseClickLayer(layer, layerID),
    });
    // console.log(feature)
    // console.log(layer)
  }

  flagClick:boolean = false
  mouseClickLayer(layer, layerID){
    this.flagClick = true
    const data: any = {};
    data.codigo = layer.feature.properties.codigo
    data.layerName = this.returnLayerName(layerID)
    switch(this.accionSelected){
      case 1:
        this.dialog.open(InfoComponent, { data });
        break
      case 2:
        if(layerID !== 4 && layerID !== 5){//Trabajos en Campo
          this.dialog.open(FotoComponent, { data });
        }else{
          data.directorio = layer.feature.properties.directorio
          this.dialog.open(TrabajoCampoFotosComponent, { data });
        }
        break
      default:
        break
    }
  }

  mouseClickMapa(layer, layerCod){
    if(!this.flagClick){
      const data: any = {};
      if(layer == null){
        switch(this.accionSelected){
          case 5:
            window.open('https://maps.google.com/?q=' + this.getLatitud() + "," + this.getLongitud(), "_blank");
            break;
          case 6:
            data.latitud = this.getLatitud()
            data.longitud = this.getLongitud()
            const dialogRef = this.dialog.open(TrabajoCampoRegistroComponent, { data });
            dialogRef.afterClosed().subscribe((res: any) => {
              if (!res.isOK) { return; }
              this.obtenerJson({id:res.layerID})
            });
            break;
          default:
            break
        }      
      }
    }else{
      this.flagClick = !this.flagClick
    }

  }

  returnLayerName(layerID:number):string{
    return this.layerList.find(f=>f.id === layerID).nombre
  }

  initFormFilter(){
    this.formGroupFilter = this.fb.group({
      layerID: [0],
      detalle: new FormArray([])
    })
    this.updateLayerFilter()

    this.formGroupFilter.controls.layerID.valueChanges.subscribe((value) => {
      (this.formGroupFilter.get('detalle') as FormArray).controls.splice(0,10)
      if(value > 0){
        let layer = this.layerList.find(f=>f.id === value)
        layer.itemsFilter.forEach(item => {
          this.createItemFilter(item)
        })        
      }
    })
  }

  initFormFilterLatLng(){
    this.formGroupFilterLatLng = this.fb.group({
      lat: ["", [Validators.required]],
      lng: ["", [Validators.required]]
    })
  }

  buscarLatLng(){
    const datos = this.formGroupFilterLatLng.value
    if(this.mapa.hasLayer(this.marcadorLatLng)){
      this.mapa.removeLayer(this.marcadorLatLng);
    }
    let latLng = [datos.lat, datos.lng]

    var iconoBase = L.Icon.extend({
      options: {
          iconSize:     [32, 32],
          // iconAnchor:   [22, 94],
          // popupAnchor:  [-3, -76]
      }
    });
    var iconoMarker = new iconoBase({iconUrl: 'assets/img/marker_pin.png'})
    this.marcadorLatLng = L.marker(latLng, {icon: iconoMarker}).addTo(this.mapa);
    this.marcadorLatLng.bindPopup("<b>Ubicación</b><br>Lat:" + latLng[0] + ", Lng:" + latLng[1]).openPopup();
    this.mapa.flyTo(latLng, 18)
  }

  initMapaBase(){
    this.mapa = L.map('mimapa', {}).setView(this.latLngDefault, 11);
    // let googleLayer = new L.Google('SATELLITE', {maxZoom: 28});
    // const googleLayer = L.tileLayer('http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}', {
    this.layerBase.mapa = L.tileLayer('http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',{
      maxZoom: 20,
      subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
    });
    this.mapa.addLayer(this.layerBase.mapa);

    L.control.scale({
      imperial: false
    }).addTo(this.mapa);

    this.mapa.on({
      mousemove: (e) => this.mouseOverMapa(e),
      click:(e) => this.mouseClickMapa(null,null)
    });
  }

  currentLatLng:any = {}
  mouseOverMapa(e:any){
    // console.log(e.latlng.lat+"|"+e.latlng.lng)
    this.currentLatLng = e.latlng
  }

  getLatitud(){
    return this.currentLatLng.lat
  }

  getLongitud(){
    return this.currentLatLng.lng
  }

  myStyle(tipoLayer:number,feature){
    let fillColor = '#C3C3C3';
    let fillOpacity = 0.8;
    let color = '#000000';
    let weight = 1;
    let dashArray = 3;
    if(tipoLayer === 2){
      let dn = feature.properties.diametro
      weight = 2
      color = COLORES_RED(dn)
      dashArray = 0
    }
    return {
      fillColor,
      fillOpacity,
      color,
      weight,
      dashArray,
    };
  }

  beforePanelClosed(panel){
    panel.isExpanded = false;
    console.log("Panel going to close!");
  }

  beforePanelOpened(panel){
    panel.isExpanded = true;
    console.log("Panel going to  open!");
  }

  afterPanelClosed(){
    console.log("Panel closed!");
  }

  afterPanelOpened(){
    console.log("Panel opened!");
  }

  closeAllPanels(){
    this.Accordion.closeAll();
  }

  openAllPanels(){
    this.Accordion.openAll();
  }

  createItemFilter(element: ItemFilterModel) {
    const fg = new FormGroup({
      tipoItemID: new FormControl(element.tipoItemID),
      itemID: new FormControl(element.itemID),
      itemNombre: new FormControl(element.itemNombre),
      itemField: new FormControl(element.itemField),
      itemValor: new FormControl(element.itemValor),
      itemListaValores: new FormControl(element.itemListaValores),
    });
    (this.formGroupFilter.controls.detalle as FormArray).push(fg);
  }

  getArrayControlsFilter() {
    return (this.formGroupFilter.get('detalle') as FormArray).controls;
  }

  buscarDatos(){
    const datos = this.formGroupFilter.value
    // console.log(datos)
    const args:any = {}
    args.cod = this.layerList.find(f=>f.id === datos.layerID).cod
    args.items = []
    datos.detalle.forEach(element => {
      if(element.itemValor.trim().length > 0){
        let item:any = {}
        item.field = element.itemField
        item.valor = element.itemValor.trim().toUpperCase()
        args.items.push(item)
      }
    })
    this.listadoResult = []
    this.gisService.listarLayerFilter$(args).subscribe(result => {
      
      this.renderColumns(result.header)
      this.listadoResult = result.data;
      this.dataSource = new MatTableDataSource(this.listadoResult);
      this.loading = false;
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      this.flagShowData = true
    })
  }

  viewDetails(e:any){
    console.log(e)
  }

  dataSource: MatTableDataSource<any>;
  pageSizeOptions: any[] = [10, 20, 30, 40, 50];
  loading: boolean;

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild('sort1', { static: true }) sort: MatSort;

  listadoResult: any[] = [];
  customColumns: any[] = [];
  displayedColumns = [];

  flagShowData:boolean = false

  layerFilterActive():string{
    const datos = this.formGroupFilter.value
    if(datos.layerID > 0){
      return this.layerList.find(f=>f.id === datos.layerID).nombre
    }else{
      return ""
    }
  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim();
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }

  renderColumns(header:any) {
    this.customColumns = []
    header.forEach(element => {
      this.customColumns.push({name: element.name, label: element.label, width: 'mat-column center-cell'})
    })
    this.customColumns.push({name: 'actions', label: '...', width: 'mat-column center-cell'})
    this.displayedColumns = this.customColumns.map((column: any) => column.name);
  }

  closeDatos(){
    this.flagShowData = false
  }

  verDatos(){
    this.flagShowData = true
  }

  exportarDatos() {
    this.asyncAction(this.listadoResult)
      .then(() => {
        this.ref.markForCheck();
      })
      .catch((e: any) => {
        this.ref.markForCheck();
      });
  }

  asyncAction(listaDatos: any[]) {
    const promise = new Promise((resolve, reject) => {
      try {
        setTimeout(() => {
          const columnsSize = [15, 20, 20, 20, 15, 30, 15, 15, 15, 15];

          this.excelService.exportToExcelGenerico(
            'REPORTE DE DATOS - ' + this.layerFilterActive(),
            'DATA',
            this.customColumns.filter((f) => f.name !== 'nro' && f.name !== 'actions'),
            listaDatos,
            columnsSize,
            'ReporteDatos' + this.layerFilterActive(),
            true,
          );
          
        }, 0);
      } catch (e) {
        reject(e);
      }
    });
    return promise;
  }

}
