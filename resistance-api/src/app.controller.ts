import { Controller, Get, Post, Param, Query, Body, Put, Patch, Delete} from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }


  @Get('health')
    getHealth(): any {
      return this.appService.getHealth();
    }


  @Post('registro/alumnos')
  createRegistroAlumnos(): any {
    return this.appService.createRegistroAlumnos();
  }

  @Get('usuarios/:id')
  getUsuarioById(@Param('id') id: string): any {
    return this.appService.getUsuario(id);
  }

  @Get('ordenes')
  getOrdenes(@Query('estado') estado: string,
  @Query('pagado') pagado: string): any {
    return this.appService.getOrdenes(estado, pagado);
  }

  @Post('crear/perfil')
  crearPerfil(
    @Body() body: 
      {nombre: string, apellido: string, edad: number}): any {
    return this.appService.crearPerfil(body);
  };

  @Put('modificar/perfil/:id')
  modificarPerfil(
    @Param('id') id: string,
    @Body() body: 
      {nombre: string, apellido: string, edad: number}): any {
    return this.appService.modificarPerfil(body, id);
  };
 
  @Patch('modificar-edad/perfil/:id')
  modificarEdadPerfil(
    @Param('id') id: string,
    @Body() body: 
      {edad: number}): any {
    return this.appService.modificarEdadPerfil(body, id);
  };

  @Delete('borrar/perfil/:id')
  borrarPerfil(
    @Param('id') id: string): any {
    return this.appService.borrarPerfil(id);
  };

 

}
