import { Routes } from '@angular/router';
import {Home} from './components/home/home';
import { Campaigns } from './components/campaigns/campaigns';
import { CreateCampaign } from './components/create-campaign/create-campaign';
import { Signup } from './components/signup/signup';

export const routes: Routes = 
[
    {path:'',component:Home},
    {path:'campaign',component:Campaigns},
    {path:'create',component:CreateCampaign},
    {path:'signup',component:Signup},
    
];
