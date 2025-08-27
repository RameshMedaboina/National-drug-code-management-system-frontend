import { Component, OnInit } from '@angular/core';
import { NdcAttributeService } from '../Service/ndcattribute.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NdcAttribute } from '../Model/NdcAttribute';

@Component({
  selector: 'app-update-ndcAttribute',
  templateUrl: './update-ndcAttribute.component.html',
  styleUrl: './update-ndcAttribute.component.css'
})
export class UpdatendcAttributeComponent implements OnInit{

  constructor(private ndcAttributeService:NdcAttributeService,
              private activateRoute:ActivatedRoute,
              private router:Router){ }
  
  id!:number;         
  ndcAttribute: NdcAttribute = new NdcAttribute();

  ngOnInit(): void {
    this.id = this.activateRoute.snapshot.params['id'];
    this.ndcAttributeService.getNdcAttributeById(this.id).subscribe(data =>{
      this.ndcAttribute = data;
    })
  }

  onSubmit(){
  
    const userConfirmd = window.confirm("Are you want to Update?");
    console.log(userConfirmd);

    if(userConfirmd){
      this.ndcAttributeService.updateNdcAttribute(this.id,this.ndcAttribute).subscribe(data => {
        this.goToNdcAttributeList();
        alert("Successfully Updated.")
      })
    }else{
      console.log("Not Updated")
    }
    
  }
  goToNdcAttributeList(){
    this.router.navigateByUrl('/ndcAttributes');
  }

}
