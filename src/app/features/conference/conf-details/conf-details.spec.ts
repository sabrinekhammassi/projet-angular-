import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../../app.routes';
import { ConfDetails } from './conf-details';
import { ConferenceService } from '../../../services/conference-service';

describe('ConfDetails', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('should open details from a card and update when the route id changes', async () => {
    const harness = await RouterTestingHarness.create('/conferences');
    const link = harness.routeNativeElement!.querySelector<HTMLAnchorElement>('a[href="/conferences/1"]');
    expect(link).toBeTruthy();
    link!.click();
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement!.querySelector('h1')?.textContent).toContain('Angular Workshop');
    expect(harness.routeNativeElement!.textContent).toContain('15/10/2026');

    await harness.navigateByUrl('/conferences/2', ConfDetails);
    expect(harness.routeNativeElement!.querySelector('h1')?.textContent).toContain('Music Festival 2026');
  });

  it('should show a message for an unknown conference', async () => {
    const harness = await RouterTestingHarness.create('/conferences/999');
    expect(harness.routeNativeElement!.textContent).toContain('Conférence introuvable');
  });

  it('should keep likes when opening conference details', async () => {
    const service = TestBed.inject(ConferenceService);
    const originalLikes = service.getConfList()[0].nbLikes;
    const harness = await RouterTestingHarness.create('/conferences');
    const buttons = harness.routeNativeElement!.querySelectorAll<HTMLButtonElement>('app-card button');
    buttons[1].click();
    await harness.fixture.whenStable();
    const details = await harness.navigateByUrl('/conferences/1', ConfDetails);
    expect(details.conference()?.nbLikes).toBe(originalLikes + 1);
  });
});
