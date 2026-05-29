import {test as baseTest} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type PomFixtureType= {
    loginPage:LoginPage;
    
}
baseTest.extend<PomFixtureType>({
    loginPage:async({page},use)=>{
        
    }
})
