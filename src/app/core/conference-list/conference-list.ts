import { Component, signal } from '@angular/core';
import { Conference } from '../../Model/conference';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Card } from '../card/card';
import { ConferenceService } from '../../services/conference-service';
@Component({
  imports: [CommonModule,FormsModule,Card],
  selector: 'app-conference-list',
  styleUrl: './conference-list.css',
  templateUrl: './conference-list.html',
})
export class ConferenceList {
  x=signal(2);
  searchItem='';
  favList=signal<Conference[]>([]);
  readonly confList = signal<Conference[]>([]);
  constructor(private confService: ConferenceService) {
    console.log(this.x());
    this.x.set(3);
    console.log(this.x());
    this.x.update(x => x + 1);
    this.confList.set(this.confService.getConfList());
    console.log(this.x());
  }
  addToFavorites(conf:Conference) {
    if (this.favList().some(favorite => favorite.id === conf.id)) {
      return alert('This conference is already in your favorites list.');
    }

    this.favList.update(favorites => [...favorites, conf]);
  }

addLike(id: number) {
  this.confService.addLike(id);
  this.confList.set(this.confService.getConfList());
}

  filter() {
    return this.confList().filter(conf => conf.titre.toLowerCase().includes(this.searchItem.toLowerCase()));
  }
}
