import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const pdfTermsAndConditionsMixin = {
  methods: {
    async downloadTermsAndConditionsPDF(namePDF = 0) {
      this.btnLoading = true;
      const content = document.getElementById('pdf-content');
      const sections = content.querySelectorAll('.pdf-page-break'); // Secciones separadas por saltos de página

      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 0;
      const contentWidth = pageWidth - 2 * margin;
      const contentHeight = pageHeight - 2 * margin;

      let isFirstPage = true; // Control para agregar la primera página sin llamar a addPage()

      for (const section of sections) {
        // Generar un canvas completo para la sección
        const canvas = await html2canvas(section, { scale: 2, useCORS: true, logging: false });
        const imgWidth = contentWidth;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        let position = 0; // Altura procesada de la sección actual

        // Dividir la sección si es más alta que una página
        while (position < canvas.height) {
          const subCanvasHeight = Math.min(
            canvas.height - position,
            canvas.width * (contentHeight / imgWidth)
          );

          // Crear un sub-canvas para la parte actual del contenido
          const subCanvas = document.createElement('canvas');
          subCanvas.width = canvas.width;
          subCanvas.height = subCanvasHeight;

          const ctx = subCanvas.getContext('2d');
          ctx.drawImage(canvas, 0, -position);

          const subImgData = subCanvas.toDataURL('image/png');

          // Validar si la cadena base64 es válida
          if (!subImgData.startsWith('data:image/png;base64,')) {
            console.error('Invalid base64 string for section');
            break;
          }

          // Agregar la imagen al PDF
          if (!isFirstPage) {
            pdf.addPage(); // Agregar una nueva página después de la primera
          } else {
            isFirstPage = false; // Control para evitar addPage() en la primera página
          }

          pdf.addImage(
            subImgData,
            'PNG',
            margin,
            margin,
            imgWidth,
            (subCanvasHeight * imgWidth) / canvas.width
          );

          // Avanzar a la siguiente parte de la sección
          position += subCanvasHeight;
        }
      }

      // Descargar el PDF generado
      switch (namePDF) {
        case 0:
          pdf.save('Terms&Conditions.pdf')
          this.btnLoading = false;
          break;
        case 1:
          pdf.save('ContratCollaboration_BookerFreelance.pdf')
          this.btnLoading = false;
          break;
      }
    }
  }
};