import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Destino {
  nombre: string;
  pais: string;
  continente: string;
  tipo: string;
  precio: number;
  imagen: string;
}

@Component({
  selector: 'app-buscador-destinos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './buscador-destinos.html',
  styleUrls: ['./buscador-destinos.css'],
})
export class BuscadorDestinos {
  destinos: Destino[] = [
    {
      nombre: 'París',
      pais: 'Francia',
      continente: 'Europa',
      tipo: 'Ciudad',
      precio: 850,
      imagen: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400',
    },
    {
      nombre: 'Roma',
      pais: 'Italia',
      continente: 'Europa',
      tipo: 'Ciudad',
      precio: 780,
      imagen:
        'https://images.unsplash.com/photo-1552832230-c0197dd311b5?fm=jpg&q=60&w=800&auto=format&fit=crop&ixlib=rb-4.1.0',
    },
    {
      nombre: 'Barcelona',
      pais: 'España',
      continente: 'Europa',
      tipo: 'Ciudad',
      precio: 720,
      imagen:
        'https://images.unsplash.com/photo-1583422409516-2895a77efded?fm=jpg&q=60&w=800&auto=format&fit=crop&ixlib=rb-4.1.0',
    },
    {
      nombre: 'Tokio',
      pais: 'Japón',
      continente: 'Asia',
      tipo: 'Ciudad',
      precio: 950,
      imagen: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400',
    },
    {
      nombre: 'Bangkok',
      pais: 'Tailandia',
      continente: 'Asia',
      tipo: 'Ciudad',
      precio: 580,
      imagen:
        'https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.1.0',
    },
    {
      nombre: 'Nueva York',
      pais: 'Estados Unidos',
      continente: 'América',
      tipo: 'Ciudad',
      precio: 1100,
      imagen: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400',
    },
    {
      nombre: 'Rio de Janeiro',
      pais: 'Brasil',
      continente: 'América',
      tipo: 'Playa',
      precio: 650,
      imagen:
        'https://plus.unsplash.com/premium_photo-1671211307997-f4f552b0601c?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.1.0',
    },
    {
      nombre: 'Cancún',
      pais: 'México',
      continente: 'América',
      tipo: 'Playa',
      precio: 720,
      imagen: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400',
    },
    {
      nombre: 'El Cairo',
      pais: 'Egipto',
      continente: 'África',
      tipo: 'Aventura',
      precio: 520,
      imagen: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400',
    },
    {
      nombre: 'Marrakech',
      pais: 'Marruecos',
      continente: 'África',
      tipo: 'Ciudad',
      precio: 480,
      imagen:
        'https://plus.unsplash.com/premium_photo-1699557068775-ae11f9f73149?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.1.0',
    },
    {
      nombre: 'Ciudad del Cabo',
      pais: 'Sudáfrica',
      continente: 'África',
      tipo: 'Aventura',
      precio: 680,
      imagen: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=400',
    },
    {
      nombre: 'Sidney',
      pais: 'Australia',
      continente: 'Oceanía',
      tipo: 'Ciudad',
      precio: 1200,
      imagen: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=400',
    },
    {
      nombre: 'Queenstown',
      pais: 'Nueva Zelanda',
      continente: 'Oceanía',
      tipo: 'Aventura',
      precio: 1150,
      imagen: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    },
    {
      nombre: 'Bali',
      pais: 'Indonesia',
      continente: 'Asia',
      tipo: 'Playa',
      precio: 620,
      imagen:
        'https://plus.unsplash.com/premium_photo-1677829177642-30def98b0963?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.1.0',
    },
    {
      nombre: 'Machu Picchu',
      pais: 'Perú',
      continente: 'América',
      tipo: 'Aventura',
      precio: 890,
      imagen:
        'https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.1.0',
    },
  ];

  // busqueda texto
  busqueda = '';

  // filtros
  continentesSeleccionados: string[] = [];
  tiposSeleccionados: string[] = [];
  precioSeleccionado = '';

  get destinosFiltrados(): Destino[] {
    return this.destinos.filter((destino) => {
      const texto = this.busqueda.toLowerCase();

      const coincideTexto =
        destino.nombre.toLowerCase().includes(texto) || destino.pais.toLowerCase().includes(texto);

      const coincideContinente =
        this.continentesSeleccionados.length === 0 ||
        this.continentesSeleccionados.includes(destino.continente);

      const coincideTipo =
        this.tiposSeleccionados.length === 0 || this.tiposSeleccionados.includes(destino.tipo);

      let coincidePrecio = true;
      if (this.precioSeleccionado === 'economico') {
        coincidePrecio = destino.precio < 500;
      } else if (this.precioSeleccionado === 'moderado') {
        coincidePrecio = destino.precio >= 500 && destino.precio <= 1000;
      } else if (this.precioSeleccionado === 'premium') {
        coincidePrecio = destino.precio > 1000;
      }

      return coincideTexto && coincideContinente && coincideTipo && coincidePrecio;
    });
  }

  toggleContinente(continente: string) {
    const i = this.continentesSeleccionados.indexOf(continente);
    if (i > -1) {
      this.continentesSeleccionados.splice(i, 1);
    } else {
      this.continentesSeleccionados.push(continente);
    }
  }

  toggleTipo(tipo: string) {
    const i = this.tiposSeleccionados.indexOf(tipo);
    if (i > -1) {
      this.tiposSeleccionados.splice(i, 1);
    } else {
      this.tiposSeleccionados.push(tipo);
    }
  }

  borrarFiltros() {
    this.busqueda = '';
    this.continentesSeleccionados = [];
    this.tiposSeleccionados = [];
    this.precioSeleccionado = '';
  }
}
