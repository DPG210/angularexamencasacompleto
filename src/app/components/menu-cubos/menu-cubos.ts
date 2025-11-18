import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ServiceCubos } from '../../services/service.cubos';
import { Cubo } from '../../models/Cubo';



@Component({
  selector: 'app-menu-cubos',
  imports: [RouterModule],
  templateUrl: './menu-cubos.html',
  styleUrl: './menu-cubos.css',
})
export class MenuCubos implements OnInit {
  public marcas!: Array<any>
  public cubos!: Array<Cubo>
  public token!: any


  constructor(private _service: ServiceCubos, 
    private _router:Router) {

  }

  ngOnInit(): void {
    this._service.getMarcas().subscribe(response => {
      this.marcas = response
    }

    )
    this.token = localStorage.getItem("token");
  }

  cerrarSesion(): void {
    this._service.token = "";
    localStorage.removeItem("token");
    this.token = null;

    this._router.navigate(["/"]).then(() => window.location.reload());
  }
}
