
import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NdcAttributeListComponent } from './ndcattribute-list/ndcattribute-list.component';
import { CreateNdcAttributeComponent } from './create-ndcattribute/create-ndcattribute.component';
import { UpdatendcAttributeComponent } from './update-ndcattribute/update-ndcattribute.component';

@NgModule({
  declarations: [
    AppComponent,
    NdcAttributeListComponent,
    CreateNdcAttributeComponent,
    UpdatendcAttributeComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [
    provideClientHydration() 
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
