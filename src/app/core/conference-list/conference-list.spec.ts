import { TestBed } from '@angular/core/testing';
import { ConferenceList } from './conference-list';
import { provideRouter } from '@angular/router';

describe('ConferenceList favorites', () => {
  it('should render a new favorite and reject duplicates after a like', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ConferenceList);
    await fixture.whenStable();
    const component = fixture.componentInstance;
    const conference = component.confList()[0];
    const originalFavorites = component.favList();

    component.addToFavorites(conference);
    await fixture.whenStable();
    expect(component.favList()).not.toBe(originalFavorites);
    expect(fixture.nativeElement.querySelector('ul').textContent).toContain(conference.titre);

    component.addLike(conference.id);
    expect(component.confList()[0].nbLikes).toBe(conference.nbLikes + 1);
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    try {
      component.addToFavorites(component.confList()[0]);
      expect(component.favList()).toHaveLength(1);
      expect(alertSpy).toHaveBeenCalledOnce();
    } finally {
      alertSpy.mockRestore();
    }
  });
});
