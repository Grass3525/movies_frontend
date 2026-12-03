import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { Movie, NewMovie } from '../../models/movie';
import { StreamingChannel } from '../../models/streaming-channel';
import { MovieApi } from '../movie-api';
import { MovieItem } from '../movie-item/movie-item';
import { MovieModal } from '../movie-modal/movie-modal';

@Component({
  selector: 'app-movie-list',
  imports: [MovieItem, MovieModal],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit {
  private api = inject(MovieApi);

  movieList = signal<Movie[]>([]);
  channelList = signal<StreamingChannel[]>([]);
  errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.onGetMovieList();
    this.onGetChannelList();
  }

  onGetMovieList(): void {
    this.api.getMovieList().subscribe({
      next: movies => this.movieList.set(movies),
      error: (e: HttpErrorResponse) =>
        this.errorMessage.set(`Cannot load movies (${e.status})`),
    });
  }

  onGetChannelList(): void {
    this.api.getChannelList().subscribe({
      next: channels => this.channelList.set(channels),
      error: (e: HttpErrorResponse) =>
        this.errorMessage.set(`Cannot load channels (${e.status})`),
    });
  }

  onAddMovie(movie: NewMovie): void {
    this.api.addMovie(movie).subscribe({
      next: () => {
        this.errorMessage.set(null);
        this.onGetMovieList();
      },
      error: (e: HttpErrorResponse) =>
        this.errorMessage.set(`Cannot create the movie (${e.status})`),
    });
  }

  onDeleteMovie(id: number): void {
    this.api.deleteMovie(id).subscribe({
      next: () => {
        this.errorMessage.set(null);
        this.onGetMovieList();
      },
      error: (e: HttpErrorResponse) =>
        this.errorMessage.set(
          e.status === 403
            ? 'You can only delete your own movies'
            : `Cannot delete the movie (${e.status})`
        ),
    });
  }
}
