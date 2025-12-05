import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { Factura, EstadoFactura } from '../../entities/factura.entity';
import { Venta } from '../../entities/venta.entity';
import * as fs from 'fs';
import * as path from 'path';

const PDFDocument = require('pdfkit');

@Injectable()
export class FacturasService {
  constructor(
    @InjectRepository(Factura)
    private facturaRepository: Repository<Factura>,
    @InjectRepository(Venta)
    private ventaRepository: Repository<Venta>,
  ) {}

  async createFromVenta(ventaId: string, manager?: EntityManager): Promise<Factura> {
    const venta = await (manager
      ? manager.findOne(Venta, { where: { id: ventaId }, relations: ['items', 'items.producto'] })
      : this.ventaRepository.findOne({
          where: { id: ventaId },
          relations: ['items', 'items.producto'],
        }));

    if (!venta) {
      throw new NotFoundException('Venta no encontrada');
    }

    // Generar número de factura
    const ultimaFactura = await (manager
      ? manager.findOne(Factura, { order: { createdAt: 'DESC' } })
      : this.facturaRepository.findOne({ order: { createdAt: 'DESC' } }));

    const numero = ultimaFactura
      ? `FAC-${String(parseInt(ultimaFactura.numero.split('-')[1]) + 1).padStart(3, '0')}`
      : 'FAC-001';

    const factura = this.facturaRepository.create({
      numero,
      fecha: venta.fecha,
      ventaId: venta.id,
      cliente: venta.cliente,
      subtotal: venta.subtotal,
      impuestos: venta.impuestos,
      total: venta.total,
      estado: EstadoFactura.PENDIENTE,
    });

    const savedFactura = manager ? await manager.save(factura) : await this.facturaRepository.save(factura);

    // Generar PDF
    const pdfPath = await this.generatePDF(savedFactura, venta);
    savedFactura.pdfPath = pdfPath;
    await (manager ? manager.save(savedFactura) : this.facturaRepository.save(savedFactura));

    return savedFactura;
  }

  async findAll(): Promise<Factura[]> {
    return this.facturaRepository.find({
      relations: ['venta', 'venta.items', 'venta.items.producto'],
      order: { fecha: 'DESC', createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Factura> {
    const factura = await this.facturaRepository.findOne({
      where: { id },
      relations: ['venta', 'venta.items', 'venta.items.producto', 'venta.usuario'],
    });
    if (!factura) {
      throw new NotFoundException('Factura no encontrada');
    }
    return factura;
  }

  async updateEstado(id: string, estado: EstadoFactura): Promise<Factura> {
    const factura = await this.findOne(id);
    factura.estado = estado;
    return this.facturaRepository.save(factura);
  }

  private async generatePDF(factura: Factura, venta: Venta): Promise<string> {
    const doc = new PDFDocument({ margin: 50 });
    const pdfDir = path.join(process.cwd(), 'uploads', 'facturas');
    
    if (!fs.existsSync(pdfDir)) {
      fs.mkdirSync(pdfDir, { recursive: true });
    }

    const pdfPath = path.join(pdfDir, `${factura.numero}.pdf`);
    const stream = fs.createWriteStream(pdfPath);
    doc.pipe(stream);

    // Encabezado
    doc.fontSize(20).text('FACTURA', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Número: ${factura.numero}`, { align: 'left' });
    doc.text(`Fecha: ${factura.fecha.toISOString().split('T')[0]}`, { align: 'left' });
    doc.moveDown();

    // Cliente
    doc.fontSize(14).text('Cliente:', { underline: true });
    doc.fontSize(12).text(factura.cliente);
    doc.moveDown();

    // Items
    doc.fontSize(14).text('Detalle:', { underline: true });
    doc.moveDown(0.5);

    let y = doc.y;
    doc.fontSize(10);
    doc.text('Producto', 50, y);
    doc.text('Cantidad', 250, y);
    doc.text('Precio Unit.', 320, y);
    doc.text('Subtotal', 420, y);
    y += 20;

    doc.moveTo(50, y).lineTo(500, y).stroke();
    y += 10;

    venta.items.forEach((item) => {
      doc.text(item.producto.nombre, 50, y);
      doc.text(item.cantidad.toString(), 250, y);
      doc.text(`$${item.precioUnitario.toFixed(2)}`, 320, y);
      doc.text(`$${item.subtotal.toFixed(2)}`, 420, y);
      y += 20;
    });

    doc.moveTo(50, y).lineTo(500, y).stroke();
    y += 20;

    // Totales
    doc.fontSize(12);
    doc.text(`Subtotal: $${factura.subtotal.toFixed(2)}`, 350, y, { align: 'right' });
    y += 20;
    doc.text(`Impuestos (16%): $${factura.impuestos.toFixed(2)}`, 350, y, { align: 'right' });
    y += 20;
    doc.fontSize(14).font('Helvetica-Bold');
    doc.text(`Total: $${factura.total.toFixed(2)}`, 350, y, { align: 'right' });

    doc.end();

    return new Promise((resolve, reject) => {
      stream.on('finish', () => resolve(pdfPath));
      stream.on('error', reject);
    });
  }
}
