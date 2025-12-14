import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeadBarComponent } from './head-bar/head-bar';
import { SearchBarComponent } from './search-bar/search-bar';
import { Auto } from './auto';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeadBarComponent, SearchBarComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css', './modal-override.css']
})
export class AppComponent {
  // simple SVG placeholder data-URI used for new cars without dedicated photos
  placeholderPhoto: string = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><rect width="100%" height="100%" fill="%233b82f6"/><text x="50%" y="50%" fill="white" font-size="36" font-family="Arial, Helvetica, sans-serif" text-anchor="middle" dominant-baseline="middle">Photo indisponible</text></svg>';

  autoList: Auto[] = [
    {
      marque: 'Audi',
      modele: 'A3 Sportback',
      prix: 139990,
      puissance: 150,
      photo: '/Photos/A3.webp',
      disponibilite: 7,
      description: 'compacte premium, agile en ville, confortable sur route, finition soignée et technologies modernes.'
    },
    {
      marque: 'Mercedes Benz',
      modele: 'Classe C',
      prix: 223000,
      puissance: 204,
      photo: '/Photos/CLASS-C.webp',
      disponibilite: 3,
      description: 'berline premium orientée confort, insonorisation et aides à la conduite, idéale trajets quotidiens et longs.'
    },
    {
      marque: 'Land Rover',
      modele: 'Defender 110',
      prix: 441000,
      puissance: 300,
      photo: '/Photos/DEFENDER.webp',
      disponibilite: 2,
      description: '4x4 robuste et polyvalent, conçu pour le tout terrain avec forte capacité de franchissement.'
    },
    {
      marque: 'Jaguar',
      modele: 'E Pace',
      prix: 369000,
      puissance: 163,
      photo: '/Photos/EPACE.webp',
      disponibilite: 4,
      description: 'SUV compact premium au design sportif, pratique au quotidien, conduite dynamique.'
    },
    {
      marque: 'Land Rover',
      modele: 'Range Rover Evoque',
      prix: 299000,
      puissance: 150,
      photo: '/Photos/EVOQUE.webp',
      disponibilite: 5,
      description: 'SUV compact haut de gamme, axé style et confort, très adapté ville/route.'
    },
    {
      marque: 'Jaguar',
      modele: 'F Pace',
      prix: 425000,
      puissance: 250,
      photo: '/Photos/FPACE.webp',
      disponibilite: 2,
      description: 'SUV premium plus spacieux, bon compromis performance, confort et usage familial.'
    },
    {
      marque: 'Alfa Romeo',
      modele: 'Giulia',
      prix: 220000,
      puissance: 200,
      photo: '/Photos/GIULIA.webp',
      disponibilite: 3,
      description: 'berline sportive au caractère marqué, comportement routier dynamique, design italien.'
    },
    {
      marque: 'Mercedes Benz',
      modele: 'GLA',
      prix: 204900,
      puissance: 163,
      photo: '/Photos/GLA.webp',
      disponibilite: 6,
      description: 'SUV compact premium, position de conduite surélevée, format pratique pour la ville.'
    },
    {
      marque: 'Mercedes Benz',
      modele: 'GLE',
      prix: 488000,
      puissance: 330,
      photo: '/Photos/GLE.webp',
      disponibilite: 2,
      description: 'grand SUV premium, très confortable, pensé pour famille et longs trajets.'
    },
    {
      marque: 'BMW',
      modele: 'iX xDrive40',
      prix: 369900,
      puissance: 326,
      photo: '/Photos/IX.webp',
      disponibilite: 1,
      description: 'SUV 100% électrique premium, très technologique, performant et agréable sur longs trajets.'
    },
    {
      marque: 'Audi',
      modele: 'Q3',
      prix: 199000,
      puissance: 150,
      photo: '/Photos/Q3.webp',
      disponibilite: 5,
      description: 'SUV compact premium polyvalent, bon équilibre habitabilité, confort et usage quotidien.'
    },
    {
      marque: 'Audi',
      modele: 'Q7',
      prix: 320000,
      puissance: 265,
      photo: '/Photos/audi-q7.jpg',
      disponibilite: 2,
      description: 'SUV premium intermédiaire, plus spacieux et routier, adapté aux longs trajets.'
    },
    {
      marque: 'Land Rover',
      modele: 'Range Rover',
      prix: 650000,
      puissance: 350,
      photo: '/Photos/RANGE.webp',
      disponibilite: 1,
      description: 'SUV de luxe très confortable, forte présence, positionné haut de gamme.'
    },
    {
      marque: 'Alfa Romeo',
      modele: 'Stelvio',
      prix: 265000,
      puissance: 280,
      photo: '/Photos/STELVIO.webp',
      disponibilite: 2,
      description: 'SUV sportif, direction précise, conduite dynamique tout en restant polyvalent.'
    },
    {
      marque: 'BMW',
      modele: 'X2',
      prix: 210000,
      puissance: 170,
      photo: '/Photos/X2.webp',
      disponibilite: 4,
      description: 'SUV compact au style coupé, orienté design et dynamisme, idéal urbain.'
    },
    {
      marque: 'BMW',
      modele: 'X3',
      prix: 373000,
      puissance: 184,
      photo: '/Photos/X3.webp',
      disponibilite: 3,
      description: 'SUV premium polyvalent, spacieux, confortable, très bon pour famille et autoroute.'
    }
  ];

  selectedAuto: Auto | null = null;

  // Return autos grouped by marque, sorted by marque and price
  get groupedAutos(): { marque: string; autos: Auto[] }[] {
    const map = new Map<string, Auto[]>();
    for (const a of this.autoList) {
      const key = a.marque || 'Autres';
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(a);
    }

    const groups: { marque: string; autos: Auto[] }[] = [];
    Array.from(map.keys()).sort().forEach(m => {
      const list = map.get(m)!.slice().sort((x, y) => x.prix - y.prix);
      groups.push({ marque: m, autos: list });
    });
    return groups;
  }

  formatPrice(value: number): string {
    return value.toLocaleString() + ' DT';
  }

  updateAuto(auto: Auto): void {
    this.selectedAuto = auto;

    // smooth scroll to the details container once it's rendered
    setTimeout(() => {
      const detailsElement = document.querySelector('.details-container');
      if (detailsElement) {
        detailsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  }

  closeDetails(): void {
    this.selectedAuto = null;
  }
}