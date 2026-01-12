import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { aaaCatSubCatComponent } from './cat-sub-cat/aaa-cat-sub-cat.component';

const routes: Routes = 
[
  { path: 'aaa', component: aaaCatSubCatComponent },

  //finally: good
  //{path: '', redirectTo: '/aaa', pathMatch: 'full'},
]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
