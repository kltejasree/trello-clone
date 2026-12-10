import axios from 'axios';
import {config} from '../../config/index.js';

const TrelloApi = axios.create({
  baseURL: 'https://api.trello.com/1',
  params: {
    key: config.apiKey,
    token: config.token,
  },
});

export default TrelloApi;


