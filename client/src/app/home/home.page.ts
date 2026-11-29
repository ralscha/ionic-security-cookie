import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { environment } from '../../environments/environment';
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [DatePipe, IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent],
})
export class HomePage {
  readonly established = httpResource<number>(() => ({ url: `${environment.serverURL}/session-established`, credentials: 'include' }));
  readonly message = httpResource.text(
    () => ({
      url: `${environment.serverURL}/secret`,
      credentials: 'include',
    }),
    { defaultValue: '' },
  );
}
