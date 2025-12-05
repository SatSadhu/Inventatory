import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class IaService {
  private aiServiceUrl: string;

  constructor(
    private httpService: HttpService,
    private configService: ConfigService,
  ) {
    this.aiServiceUrl = this.configService.get<string>('AI_SERVICE_URL', 'http://localhost:8000');
  }

  async getForecast(productoId: string, dias: number = 30) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(`${this.aiServiceUrl}/forecast`, {
          producto_id: productoId,
          dias,
        }),
      );
      return response.data;
    } catch (error) {
      console.error('Error calling AI service:', error);
      return { error: 'Servicio de IA no disponible' };
    }
  }

  async getAlertas() {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.aiServiceUrl}/alertas`),
      );
      return response.data;
    } catch (error) {
      console.error('Error calling AI service:', error);
      return { alertas: [] };
    }
  }

  async chat(mensaje: string, contexto?: any) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(`${this.aiServiceUrl}/chatbot`, {
          mensaje,
          contexto,
        }),
      );
      return response.data;
    } catch (error) {
      console.error('Error calling AI service:', error);
      return { respuesta: 'Lo siento, el servicio de IA no está disponible en este momento.' };
    }
  }
}

