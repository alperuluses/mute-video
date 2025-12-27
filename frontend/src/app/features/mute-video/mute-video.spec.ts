import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MuteVideo } from './mute-video';

describe('MuteVideo', () => {
  let component: MuteVideo;
  let fixture: ComponentFixture<MuteVideo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MuteVideo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MuteVideo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
