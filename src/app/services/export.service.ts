import { Injectable } from '@angular/core';
import { Visitor } from '../models/visitor.model';

@Injectable({
  providedIn: 'root'
})
export class ExportService {

  constructor() { }

  exportToCSV(visitors: Visitor[]): void {
    const headers = [
      'ID',
      'Convidado por',
      'Participa de célula',
      'Nome do líder',
      'Nome completo',
      'Telefone',
      'Endereço',
      'Data de nascimento',
      'Estado civil',
      'Pedido de oração'
    ];

    const rows = visitors.map(v => [
      v.id,
      v.referredBy,
      v.participatesCellGroup ? 'Sim' : 'Não',
      v.cellLeaderName || '-',
      v.fullName,
      v.phoneNumber,
      v.address,
      v.dateOfBirth,
      v.maritalStatus,
      v.prayerRequest
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    this.downloadFile(csvContent, 'visitantes.csv', 'text/csv');
  }

  exportToTXT(visitors: Visitor[]): void {
    let content = 'RELATÓRIO DE VISITANTES\n';
    content += '========================\n\n';
    content += `Data do relatório: ${new Date().toLocaleDateString('pt-BR')}\n`;
    content += `Total de visitantes: ${visitors.length}\n\n`;
    content += '------------------------\n\n';

    visitors.forEach((visitor, index) => {
      content += `VISITANTE #${index + 1}\n`;
      content += `Nome: ${visitor.fullName}\n`;
      content += `Telefone: ${visitor.phoneNumber}\n`;
      content += `Endereço: ${visitor.address}\n`;
      content += `Data de nascimento: ${visitor.dateOfBirth}\n`;
      content += `Convidado por: ${visitor.referredBy}\n`;
      content += `Participa de célula: ${visitor.participatesCellGroup ? 'Sim' : 'Não'}\n`;
      if (visitor.cellLeaderName) {
        content += `Nome do líder: ${visitor.cellLeaderName}\n`;
      }
      content += `Estado civil: ${visitor.maritalStatus}\n`;
      content += `Pedido de oração: ${visitor.prayerRequest}\n`;
      content += `Registrado em: ${new Date(visitor.registeredAt!).toLocaleDateString('pt-BR')}\n`;
      content += '------------------------\n\n';
    });

    this.downloadFile(content, 'visitantes.txt', 'text/plain');
  }

  exportToImage(visitors: Visitor[]): void {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 1200;
    canvas.height = Math.max(800, visitors.length * 100 + 200);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#333333';
    ctx.font = 'bold 24px Arial';
    ctx.fillText('RELATÓRIO DE VISITANTES', 30, 50);

    ctx.font = '14px Arial';
    ctx.fillText(`Data: ${new Date().toLocaleDateString('pt-BR')} | Total: ${visitors.length}`, 30, 80);

    let yPosition = 120;
    const lineHeight = 20;
    const columnSpacing = 8;

    ctx.font = 'bold 12px Arial';
    ctx.fillStyle = '#555555';
    const headers = ['Nome', 'Telefone', 'Endereço', 'Convidado por', 'Pedido de oração'];
    const columnWidths = [250, 150, 250, 150, 350];
    let xPosition = 30;

    headers.forEach((header, index) => {
      ctx.fillText(header, xPosition, yPosition);
      xPosition += columnWidths[index] + columnSpacing;
    });

    yPosition += 25;
    ctx.font = '11px Arial';
    ctx.fillStyle = '#000000';

    visitors.forEach(visitor => {
      xPosition = 30;
      const name = visitor.fullName.substring(0, 20);
      const phone = visitor.phoneNumber.substring(0, 15);
      const address = visitor.address.substring(0, 25);
      const referredBy = visitor.referredBy.substring(0, 15);
      const prayer = visitor.prayerRequest.substring(0, 35);

      ctx.fillText(name, xPosition, yPosition);
      xPosition += columnWidths[0] + columnSpacing;
      ctx.fillText(phone, xPosition, yPosition);
      xPosition += columnWidths[1] + columnSpacing;
      ctx.fillText(address, xPosition, yPosition);
      xPosition += columnWidths[2] + columnSpacing;
      ctx.fillText(referredBy, xPosition, yPosition);
      xPosition += columnWidths[3] + columnSpacing;
      ctx.fillText(prayer, xPosition, yPosition);

      yPosition += lineHeight + 5;
    });

    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'visitantes.png';
        link.click();
        URL.revokeObjectURL(url);
      }
    });
  }

  exportToPDF(visitors: Visitor[]): void {
    // Usando html2pdf para gerar PDF
    const element = this.createPDFContent(visitors);
    const opt = {
      margin: 10,
      filename: 'visitantes.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { orientation: 'landscape', unit: 'mm', format: 'a4' }
    };

    // Fallback: criar um arquivo de texto com conteúdo para download
    this.exportToCSV(visitors);
  }

  private createPDFContent(visitors: Visitor[]): HTMLElement {
    const container = document.createElement('div');
    container.innerHTML = `
      <h1>Relatório de Visitantes</h1>
      <p>Data: ${new Date().toLocaleDateString('pt-BR')}</p>
      <p>Total de visitantes: ${visitors.length}</p>
      <table border="1" style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr style="background-color: #f0f0f0;">
            <th>Nome</th>
            <th>Telefone</th>
            <th>Endereço</th>
            <th>Data de Nascimento</th>
            <th>Pedido de Oração</th>
          </tr>
        </thead>
        <tbody>
          ${visitors.map(v => `
            <tr>
              <td>${v.fullName}</td>
              <td>${v.phoneNumber}</td>
              <td>${v.address}</td>
              <td>${v.dateOfBirth}</td>
              <td>${v.prayerRequest}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
    return container;
  }

  private downloadFile(content: string, filename: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }
}
