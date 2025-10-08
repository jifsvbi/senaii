import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';

const routes: Routes = [
{
  path: "",
  component: MainLayoutComponent,
  children: [
    {
      path: "",
      loadChildren: () => import('./pages/home/home.module').then(m => m.HomePageModule)
},
    {
      path: "settings",
      loadChildren: () => import('./pages/settings/settings.module').then(m => m.SettingsPageModule)

},
  ]
},
   {
    path: "**",
    redirectTo: "",   
   }
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
