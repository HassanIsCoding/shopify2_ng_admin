import { Injectable } from '@angular/core';
import { Router, NavigationExtras } from "@angular/router";
import { Observable } from 'rxjs';
import { Subject } from 'rxjs';

//import 'rxjs/add/operator/map';
import { map } from 'rxjs/operators';

import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { API_Return, vm_NavItem } from '../app/Menu/Child_Menu_Recursive/Menu_interface';
import { GlobalUrls } from '../app/Global/GlobalUrls';



@Injectable()
export class LoginService {

    public get loginUrl() { return "loginUrl"; }
    public get homeUrl() { return "homeUrl"; }

    //public loginRedirectUrl: string | null;
    //public logoutRedirectUrl: string | null;
    //public reLoginDelegate: () => void;

    private previousIsLoggedInCheck = false;
    private _loginStatus = new Subject<boolean>();


    constructor( private router: Router
        //, private configurations:   ConfigurationService
        //, private localStorage:     LocalStoreManager

        //, private _GlobalStrings:   GlobalStringsService
        //, private _GlobalUrls:      GlobalUrl_Service
        , private _HttpClient:      HttpClient
        , private _GlobalUrls: GlobalUrls
        
    )
    {
        // body
        console.log("LoginService  constructor");
        
    }



    _1002_103_Fetch_menu(_LoggedInUser: string)
    : Observable<API_Return<vm_NavItem[]>>
    {
        console.log("_1002_103_Fetch_menu :"+JSON.stringify(_LoggedInUser));

        let myHttpParams = new HttpParams()
        //.append(GlobalStrings.EID, JSON.stringify(_EID))
        .append("LoggedInUser", JSON.stringify(_LoggedInUser));

        let requestBody = myHttpParams;
        // dont dare to type the following, just copy it. too imp to let the api catch the params
        let _HttpHeaders  = new HttpHeaders({"Content-Type":"application/x-www-form-urlencoded"});
       
        return this._HttpClient.post<API_Return<vm_NavItem[]>>(
            this._GlobalUrls.url_fetch_menu
            ,requestBody // dont dare to put brackets here
            ,{headers: _HttpHeaders}
        );
    }
   
    
}
