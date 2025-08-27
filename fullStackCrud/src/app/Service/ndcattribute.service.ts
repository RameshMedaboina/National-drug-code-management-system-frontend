import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { NdcAttribute } from "../Model/NdcAttribute";

@Injectable({
    providedIn: "root"
})
export class NdcAttributeService{

    private baseUrl = "http://localhost:8080/api/v1/ndcAttributes";
    constructor(private httpClient:HttpClient){}
    
    getNdcAttributeList():Observable<NdcAttribute[]>{
        return this.httpClient.get<NdcAttribute[]>(this.baseUrl);
    }

    createNdcAttribute(ndcAttribute:NdcAttribute):Observable<Object>{
        return this.httpClient.post(`${this.baseUrl}`,ndcAttribute);
    }

    getNdcAttributeById(id:number): Observable<NdcAttribute>{
        return this.httpClient.get<NdcAttribute>(`${this.baseUrl}/${id}`);
    }

    updateNdcAttribute(id:number,ndcAttribute:NdcAttribute): Observable<Object>{
        return this.httpClient.put(`${this.baseUrl}/${id}`,ndcAttribute);
    }

    deleteNdcAttribute(id:number):Observable<object>{
        return this.httpClient.delete(`${this.baseUrl}/${id}`);
    }
}