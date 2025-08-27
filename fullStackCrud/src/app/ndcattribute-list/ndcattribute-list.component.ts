import { Component} from '@angular/core';
import { NdcAttribute } from '../Model/NdcAttribute';
import { NdcAttributeService } from '../Service/ndcattribute.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ndcattribute-list',
  templateUrl: './ndcattribute-list.component.html',
  styleUrl: './ndcattribute-list.component.css'
})
export class NdcAttributeListComponent {

  ndcattributes: NdcAttribute[] = [];

  constructor(private ndcAttributeService:NdcAttributeService,private router:Router){}
  

  ngOnInit():void {
    this.getNdcAttributes();
  }

  private getNdcAttributes(){
    this.ndcAttributeService.getNdcAttributeList().subscribe(data =>{
      this.ndcattributes = data;
    });
  }

  updateNdcAttribute(id:number){
    this.router.navigate(["update-ndcattribute",id]);
  }
  deleteNdcAttribute(id:number){
    const userConfirmd = window.confirm("Are you want to delete?");
    console.log(userConfirmd);

    if(userConfirmd){
      this.ndcAttributeService.deleteNdcAttribute(id).subscribe(data => {
        console.log(data);
        this.getNdcAttributes();
        alert("Successfully Deleted.")
      })
      console.log("Deleted");
    }else{
      console.log("Not Deleted")
    }
    
  }
}
