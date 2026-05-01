import http from 'k6/http';
import { check, sleep, group } from 'k6';


// const BASE_URL = 'https://api.rosterbites.ca';
const USERNAME = 'chandru61236@gmail.com';
const PASSWORD = 'Chandru@12345';

export const options = {
    vus: 5,
    duration: '5s',
    thresholds: {
        checks: ['rate>0.9'],
        http_req_duration: ['p(95)<1000'], // fail if slow

    },
    //add some stuff
    ///alll are going good 

    // i jus added some loop 
    //verfiy check
    //git  format 
    //the file will changes 
};

export default function () {

    group('Login Flow', function () {


        let userregister = false;
        //verify connection
        const payload = {
            username: USERNAME,
            password: PASSWORD
            //check  connection
        };

        const params = {
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const response = http.post(
            `${BASE_URL}/v1/api/auth/login`,
            JSON.stringify(payload),
            params
        );

        userregister = check(response, {
            "status is 200": (res) => res.status === 200,
            "login response contain token": (res) => res.json('token') !== undefined,
        });

        if (!userregister) {
            console.error(`User registration failed ${response.status} - ${response.body}`);
        }

    });

    sleep(1);
}