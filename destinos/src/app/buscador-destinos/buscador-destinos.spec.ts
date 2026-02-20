import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscadorDestinos } from './buscador-destinos';

describe('BuscadorDestinos', () => {
  let component: BuscadorDestinos;
  let fixture: ComponentFixture<BuscadorDestinos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscadorDestinos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuscadorDestinos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
