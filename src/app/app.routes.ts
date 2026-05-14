import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { Contacts } from './contacts/contacts';
import { Items } from './items/items';
import { Cardet } from './cardet/cardet';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'products', component: Products },
  { path: 'contacts', component: Contacts },
  { path: 'items', component: Items },
  { path: 'product-details/:id', component: Cardet },
];