import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MappingComponent } from './views/pages/mapping/mapping.component';
import { HttpClientModule } from '@angular/common/http';
import { HeaderComponent } from './views/pages/header/header/header.component';
import { MatCheckboxModule, MatDialogModule, MatExpansionModule, MatIconModule, MatInputModule, MatPaginatorModule, MatSelectModule, MatSortModule, MatTableModule } from '@angular/material';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule } from '@angular/forms';
import { DigitOnlyNumberDirective } from './core/directivas/digit.only.number.directive';
import { InfoComponent } from './views/pages/mapping/info/info.component';
import { FotoComponent } from './views/pages/mapping/foto/foto.component';
import { TwoDecimaNumberDirective } from './core/directivas/two.decimal.number.directive';
import { TrabajoCampoRegistroComponent } from './views/pages/mapping/trabajocampo/trabajo-campo-registro/trabajo-campo-registro.component';
import { TrabajoCampoFotosComponent } from './views/pages/mapping/trabajocampo/trabajo-campo-fotos/trabajo-campo-fotos.component';

@NgModule({
  declarations: [
    AppComponent,
    MappingComponent,
    HeaderComponent,
    DigitOnlyNumberDirective,
    TwoDecimaNumberDirective,
    InfoComponent,
    FotoComponent,
    TrabajoCampoRegistroComponent,
    TrabajoCampoFotosComponent,
  ],
  entryComponents: [
    InfoComponent,
    FotoComponent,
    TrabajoCampoRegistroComponent,
    TrabajoCampoFotosComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    BrowserAnimationsModule,
    MatExpansionModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatTableModule,
    MatSortModule,
    MatIconModule,
    MatPaginatorModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
