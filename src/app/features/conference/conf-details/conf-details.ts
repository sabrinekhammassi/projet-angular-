import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { ConferenceService } from '../../../services/conference-service';

@Component({
  selector: 'app-conf-details',
  imports: [DatePipe, RouterLink],
  templateUrl: './conf-details.html',
  styleUrl: './conf-details.css',
})
export class ConfDetails {
  private readonly conferences = inject(ConferenceService).conferences;
  private readonly params = toSignal(inject(ActivatedRoute).paramMap);
  readonly conference = computed(() =>
    this.conferences().find(conf => String(conf.id) === this.params()?.get('id'))
  );
}
