import {A11yModule} from '@angular/cdk/a11y';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
// Material Navigation
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
// Material Layout
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatListModule } from '@angular/material/list';
import { MatStepperModule } from '@angular/material/stepper';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTreeModule } from '@angular/material/tree';
// Material Buttons & Indicators
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatBadgeModule } from '@angular/material/badge';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatNativeDateModule, MatRippleModule } from '@angular/material/core';

// Material Popups & Modals
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
// Material Data tables
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';




import {ObserversModule} from '@angular/cdk/observers';
import {OverlayModule} from '@angular/cdk/overlay';

import {PlatformModule} from '@angular/cdk/platform';
import {PortalModule} from '@angular/cdk/portal';

import {ScrollingModule, CdkScrollableModule} from '@angular/cdk/scrolling';
import {CdkStepperModule} from '@angular/cdk/stepper';
import {CdkTableModule} from '@angular/cdk/table';
import {BidiModule} from '@angular/cdk/bidi';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterLinkActive, RouterModule, RouterOutlet, Routes, provideRouter } from '@angular/router';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { HttpClientModule }         from "@angular/common/http";


import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MenuItemComponent } from './Menu/Child_Menu_Recursive/menu-item.component';
import { AuthInterceptor2 } from './httpInterceptor2';
import { GlobalUrls } from './Global/GlobalUrls';
import { LoginService } from '../services/LoginService';
import { aaaCatSubCatComponent } from './cat-sub-cat/aaa-cat-sub-cat.component';



@NgModule({
  declarations: [
    AppComponent,
    MenuItemComponent,
    aaaCatSubCatComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,

    HttpClientModule,
    BrowserAnimationsModule,
    BrowserModule,
    A11yModule,
    BidiModule,
    ObserversModule,
    OverlayModule,
    PlatformModule,
    PortalModule,

    //ScrollDispatcher,
    //ScrollingModule, CdkScrollableModule, ScrollDispatchModule,

    CdkStepperModule,
    CdkTableModule,
      
    // Material
    MatAutocompleteModule,
    MatButtonModule,

    MatButtonToggleModule
    , MatCardModule
    , MatDividerModule
    , MatCheckboxModule
    , MatChipsModule
    , MatDatepickerModule
    , MatDialogModule
    , MatExpansionModule
    , MatGridListModule
    , MatIconModule
    , MatInputModule
    , MatListModule
    , MatStepperModule
    , MatMenuModule

    , MatRadioModule
    , MatRippleModule
    , MatSelectModule
    , MatSidenavModule
    , MatSlideToggleModule
    , MatSliderModule
    , MatSnackBarModule
    , MatTabsModule
    , MatTreeModule
    , MatToolbarModule
    , MatTooltipModule
    //, MatNativeDateModule
    , MatPaginatorModule
    , MatSortModule 
    , MatTableModule

    , AppRoutingModule
    , RouterOutlet
    , RouterModule 
    , MatProgressSpinnerModule
    , MatProgressBarModule
    , MatBadgeModule
     
  ],
  providers: [
    //services goes here
    LoginService,
    // UberService,
    GlobalUrls,


    {
      provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor2, multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
