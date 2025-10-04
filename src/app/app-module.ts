import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';
import { FormUser } from './components/form-user/form-user';
import { UserList } from './components/user-list/user-list';
import { RegisterComponent } from './Auth/register/register';
import { UpdateProfileComponent } from './Auth/update-profile/update-profile';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { provideHttpClient } from '@angular/common/http';

@NgModule({
  declarations: [
    App,
    Navbar,
    Footer,
    FormUser,
    UserList,
    RegisterComponent,
    UpdateProfileComponent

  
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    HttpClient,
    provideHttpClient(),
    
    
  ],
  bootstrap: [App]
})
export class AppModule { }
