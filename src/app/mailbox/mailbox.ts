import { Component } from '@angular/core';

type Tape = {
  fromUserId: number,
  duration: number,
  theme: string
}

@Component({
  selector: 'app-mailbox',
  imports: [],
  templateUrl: './mailbox.html',
  styleUrl: './mailbox.css',
})
export class Mailbox {
  tapesList: Tape[] = [{
    fromUserId: 123,
    duration: 5.23,
    theme: "Joke"
  },{
    fromUserId: 123,
    duration: 5.73,
    theme: "Gossip"
  }]
}
