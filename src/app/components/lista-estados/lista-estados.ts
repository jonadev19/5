import { Component, OnInit } from '@angular/core';
import { EstadoService } from '../../services/estado';
import { Estado } from '../../interfaces/estado.interface';

@Component({
  selector: 'app-lista-estados',
  standalone: true,
  templateUrl: './lista-estados.html',
  styleUrls: ['./lista-estados.css']
})
export class ListaEstadosComponent implements OnInit {

  estados: Estado[] = [];

  constructor(private estadoService: EstadoService) {

  }

  ngOnInit() {
    this.estadoService.obtenerEstados().subscribe(data => {
      this.estados = data;
      console.log(this.estados)
    });
  }

}
