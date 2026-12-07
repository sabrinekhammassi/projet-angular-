import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Card } from './card';
import { provideRouter } from '@angular/router';

describe('Card', () => {
  let component: Card;
  let fixture: ComponentFixture<Card>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Card],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Card);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('conf', {
      id: 1,
      titre: 'Angular Workshop',
      description: 'Atelier Angular',
      date: new Date(2026, 9, 15),
      lieu: 'Tunis',
      prix: 50,
      imageUrl: 'images/event.jpeg',
      nbPlaces: 30,
      category: 'Technologie',
      nbLikes: 7,
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the month in the conference date', () => {
    expect(fixture.nativeElement.textContent).toContain('15/10/2026');
  });
});
