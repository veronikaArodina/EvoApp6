import { Component, OnInit } from '@angular/core';
import { BooksService } from '../books.service';
@Component({
  selector: 'app-book',
  templateUrl: './book.component.html',
  styleUrls: ['./book.component.css']
})
export class BookComponent implements OnInit {
  book: any;

  constructor(private booksService: BooksService) { }

  ngOnInit(): void {
    this.book = this.booksService.getBook();
    console.log(this.book);
  }
}