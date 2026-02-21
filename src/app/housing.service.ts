import { Injectable } from '@angular/core';
import { Housinglocation } from './housinglocation';

@Injectable({
  providedIn: 'root'
})
export class HousingService {
  url = 'http://localhost:3000/locations';
  constructor() {}
      async getAllHousingLocations() : Promise<Housinglocation[]> {
        const data = await fetch(this.url);
        return (await data.json()) ?? [];

      }

      async getHousingLocationById(id: Number) : Promise<Housinglocation | undefined> {
         const data = await fetch(`${this.url}?id=${id}`);
         const locationJson = await data.json();
         return locationJson[0] ?? {};
      }

      submitApplication(firstName: string, lastName: string, email: string) {
       console.log(firstName, lastName, email);
      }
  
}

