import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NdcAttributeListComponent } from './ndcattribute-list/ndcattribute-list.component';
import { CreateNdcAttributeComponent } from './create-ndcattribute/create-ndcattribute.component';
import { UpdatendcAttributeComponent } from './update-ndcattribute/update-ndcattribute.component';

const routes: Routes = [
  {path:"",redirectTo:"ndcattributes",pathMatch:"full"},
  {path:"ndcattributes",component:NdcAttributeListComponent},
  {path:"create-ndcattribute",component:CreateNdcAttributeComponent},
  {path:"update-ndcattribute/:id",component:UpdatendcAttributeComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
