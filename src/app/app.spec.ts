import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { provideRouter, Router } from '@angular/router';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should display conferences by default and navigate from home', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    await fixture.whenStable();
    expect(router.url).toBe('/conferences/list');
    expect(fixture.nativeElement.querySelector('app-conference-list')).toBeTruthy();
    await router.navigateByUrl('/home');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-home')).toBeTruthy();
    expect(router.url).toBe('/home');

    const conferencesLink = compiled.querySelector<HTMLAnchorElement>('a[href="/conferences"]');
    expect(conferencesLink).toBeTruthy();
    conferencesLink!.click();
    await fixture.whenStable();
    expect(router.url).toBe('/conferences/list');
    expect(compiled.querySelector('app-home')).toBeNull();
    expect(compiled.querySelector('app-conference-list')).toBeTruthy();
  });

  it('should display a 404 page for an unknown address', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/unknown-page');
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('app-not-found')?.textContent).toContain('404');
  });

  it('should toggle the mobile navigation menu', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const button = fixture.nativeElement.querySelector('.navbar-toggler') as HTMLButtonElement;
    const menu = fixture.nativeElement.querySelector('#navbarMenu') as HTMLElement;
    button.click();
    await fixture.whenStable();
    expect(menu.classList.contains('show')).toBe(true);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    button.click();
    await fixture.whenStable();
    expect(menu.classList.contains('show')).toBe(false);
  });
});
