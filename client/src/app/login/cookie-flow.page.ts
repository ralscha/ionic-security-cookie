import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonTitle } from '@ionic/angular';

@Component({
  imports: [RouterLink, IonContent, IonHeader, IonToolbar, IonTitle],
  template: `
    <ion-header><ion-toolbar><ion-title>Cookie authentication</ion-title></ion-toolbar></ion-header>
    <ion-content class="ion-padding">
      <ol>
        <li><a routerLink="/login">Sign in</a> to establish a server session. The browser receives a session cookie.</li>
        <li><a routerLink="/home">Open the protected page</a> to see the server response and the session start time.</li>
        <li>Sign out using the application menu, then return to the protected page to see the sign-in prompt.</li>
      </ol>
    </ion-content>`
})
export class CookieFlowPage {}
