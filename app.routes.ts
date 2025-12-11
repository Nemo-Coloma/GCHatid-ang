import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component'; 
import { OptionsComponent } from './options/options.component';

export const routes: Routes = [
  { path: '', component: LoginComponent }, // The landing page
  { path: 'options', component: OptionsComponent },
  // The following routes are placeholders and were causing infinite redirects.
  // Uncomment and update them with a component when you are ready to implement them.
  // { path: 'Pickup', component: PickupComponent },
  // { path: 'location', component: LocationComponent },
  // { path: 'pahatid', component: PahatidComponent },
  // Add routes for adminpage.html, driverlogin.html, term.html if needed
  { path: '**', redirectTo: '' } // Fallback
];