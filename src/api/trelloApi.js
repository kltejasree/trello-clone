import axios from 'axios';
import {config} from '../../config/index.js';

const TrelloApi = axios.create({
  baseURL: config.baseURL,
  params: {
    key: config.apiKey,
    token: config.token,
  },
});

export default TrelloApi;


