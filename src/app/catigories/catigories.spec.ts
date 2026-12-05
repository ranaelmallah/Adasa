import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Catigories } from './catigories';

describe('Catigories', () => {
  let component: Catigories;
  let fixture: ComponentFixture<Catigories>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Catigories]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Catigories);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
