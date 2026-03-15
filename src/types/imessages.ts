export interface IMessage {
  text: string;
  date: number;
  contact: string;
  is_from_me: boolean;
}

export interface IMessagesData {
  messages: IMessage[];
  error?: string;
}
