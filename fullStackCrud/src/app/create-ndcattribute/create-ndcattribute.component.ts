import { Component } from '@angular/core';
import { NdcAttribute } from '../Model/NdcAttribute';
import { NdcAttributeService } from '../Service/ndcattribute.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-ndcattribute',
  templateUrl: './create-ndcattribute.component.html',
  styleUrl: './create-ndcattribute.component.css'
})
export class CreateNdcAttributeComponent {

  constructor(private ndcattributeService:NdcAttributeService,private router:Router){}

  ndcattribute: NdcAttribute = new NdcAttribute();


  savendcattribute(){
    this.ndcattributeService.createNdcAttribute(this.ndcattribute).subscribe(data=>{
      console.log(data);
      this.goTondcattributeList();
    },
    error => console.log(error))
  }

  goTondcattributeList(){
    this.router.navigateByUrl('ndcattributes');
  }

  onSubmit(){
    console.log(this.ndcattribute);
    this.savendcattribute();
  }
}
