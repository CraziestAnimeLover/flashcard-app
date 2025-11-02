import jsPDF from 'jspdf';

export const exportFlashcardToPDF = (flashcard) => {
  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text(flashcard.title, 20, 30);

  doc.setFontSize(12);
  doc.text(`Created: ${new Date(flashcard.createdAt).toLocaleDateString()}`, 20, 50);
  doc.text(`Number of terms: ${flashcard.terms.length}`, 20, 60);

  let yPosition = 80;
  flashcard.terms.forEach((term, index) => {
    if (yPosition > 270) {
      doc.addPage();
      yPosition = 30;
    }

    doc.setFontSize(14);
    doc.text(`${index + 1}. ${term.term}`, 20, yPosition);
    yPosition += 10;

    doc.setFontSize(10);
    doc.text(`   Definition: ${term.definition}`, 20, yPosition);
    yPosition += 20;
  });

  doc.save(`${flashcard.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`);
};
