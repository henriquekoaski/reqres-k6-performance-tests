import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 1,
  duration: '10s',
};

const API_KEY = __ENV.REQRES_API_KEY;

export default function () {
  const params = {
    headers: {
      'x-api-key': API_KEY,
    },
  };

  const response = http.get('https://reqres.in/api/users?page=2', params);

  check(response, {
    'status should be 200': (r) => r.status === 200,
  });

  sleep(1);
}