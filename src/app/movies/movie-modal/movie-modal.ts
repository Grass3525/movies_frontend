import { Component, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NewMovie } from '../../models/movie';
import { StreamingChannel } from '../../models/streaming-channel';

@Component({
  selector: 'app-movie-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './movie-modal.html',
  styleUrl: './movie-modal.css',
})
export class MovieModal {
  private fb = inject(FormBuilder);

  channelList = input.required<StreamingChannel[]>();
  addMovie = output<NewMovie>();

  addMovieForm = this.fb.nonNullable.group({
    title: ['', Validators.required],
    subtitle: [''],
    director: ['', Validators.required],
    description: ['', Validators.required],
    channels: [[] as number[]],
  });

  onSubmit(): void {
    if (this.addMovieForm.invalid) return;
    const value = this.addMovieForm.getRawValue();
    this.addMovie.emit({ ...value, subtitle: value.subtitle || null });
    this.addMovieForm.reset();
  }
}
