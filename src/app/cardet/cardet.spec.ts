import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cardet } from './cardet';

describe('Cardet', () => {
  let component: Cardet;
  let fixture: ComponentFixture<Cardet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cardet],
    }).compileComponents();

    fixture = TestBed.createComponent(Cardet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

